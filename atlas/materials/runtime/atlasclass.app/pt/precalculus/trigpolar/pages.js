// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Funções trigonométricas e polares", sub: "dar voltas e mais voltas",
    body: `
      <p class="lede">Um ponto percorre um círculo. Sua altura sobe, desce e sobe de novo, repetindo-se para sempre. As funções que descrevem essa altura e essa largura são o <b>seno</b> e o <b>cosseno</b>, e tudo neste capítulo nasce delas.</p>
      <p>A figura faz um ponto girar no <b>círculo trigonométrico</b> (raio 1). Sua altura, levada para a direita, desenha o gráfico de ${tex.inline(String.raw`y = \sin\theta`)} em função do ângulo θ: sobe até 1 em um quarto de volta, volta a 0 em meia volta, desce a −1 e retorna ao início após uma volta inteira, θ = 2π.</p>
      <p>O capítulo constrói as funções trigonométricas a partir do círculo (3.1–3.4), dá a elas forma de <b>senoides</b> que modelam marés, rodas e estações do ano (3.5–3.7), acrescenta a tangente, as inversas e as recíprocas (3.8–3.11) e as identidades que as ligam (3.12). Termina com as <b>coordenadas polares</b>, em que um ponto é nomeado por sua distância e seu ângulo, e com as curvas que elas desenham (3.13–3.15).</p>
      <p>Esta é a Unidade 3 do AP Precalculus, cerca de 30–35% da prova.</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "O círculo trigonométrico e a curva seno",
  },
  {
    kicker: '3.1', title: "Fenômenos periódicos", sub: "o mesmo padrão, repetidamente",
    body: `
      <p class="lede">Uma função é <b>periódica</b> se suas saídas se repetem em intervalos regulares: existe um número positivo <i>k</i> com <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>) para todo <i>x</i>. O menor <i>k</i> desse tipo é o <b>período</b>.</p>
      <p>As marés, as horas de luz do dia, um batimento cardíaco e uma roda girando são todos periódicos. Um período do gráfico, um <b>ciclo</b>, determina a função inteira: todo outro ciclo é uma cópia deslocada por um múltiplo do período.</p>
      <p>A figura traça ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)}, de período ${M.PER.P}. O trecho vermelho é um ciclo; os dois pontos vermelhos, a ${M.PER.P} de distância, ficam sempre à mesma altura:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>O que acontece em um ciclo acontece em todos. <i>g</i> atinge seu máximo ${g(M.G1MAX)} em <i>x</i> = 2/3, e portanto também em 2/3 + 4<i>k</i> para todo inteiro <i>k</i>. Os intervalos em que ela cresce ou decresce, e em que é côncava para cima ou para baixo, se repetem do mesmo modo. A taxa de variação média também: em qualquer intervalo de um período inteiro ela é 0, pois a função termina onde começou.</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "Um ciclo, repetido",
  },
  {
    kicker: '3.2', title: "Seno, cosseno e tangente", sub: "um ângulo, medido em raios",
    body: `
      <p class="lede">Um ângulo em <b>posição padrão</b> começa no eixo <i>x</i> positivo e gira no sentido anti-horário (horário, se o ângulo é negativo) até seu <b>lado terminal</b>. Seu tamanho em <b>radianos</b> é o arco que ele determina, medido em raios.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>No círculo trigonométrico, o comprimento do arco azul é o próprio θ; no círculo de raio ${R2}, o arco vermelho é ${R2} vezes mais longo. Para <b>θ = ${X2}</b> radianos, o arco vermelho é ${g(M.arc(R2, X2))}, e ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°.</p>
      <p>Onde o lado terminal encontra um círculo de raio <i>r</i>, no ponto (<i>x</i>, <i>y</i>), as três razões não dependem de <i>r</i>, pois os triângulos são semelhantes:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>Em θ = ${X2} no raio ${R2}, o ponto é (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}), então sen ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)} e cos ${X2} = ${f(Math.cos(X2), 3)}. No círculo trigonométrico, <i>r</i> = 1 e o ponto é simplesmente (cos θ, sen θ). A tangente é a inclinação do lado terminal.</p>
      <p>Ângulos que diferem por um número inteiro de voltas, θ e θ + 2π<i>k</i>, compartilham o lado terminal, então têm o mesmo seno, cosseno e tangente.</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "Um ângulo como arco, medido em raios",
  },
  {
    kicker: '3.3', title: "Valores das funções seno e cosseno", sub: "os ângulos notáveis e seus sinais",
    body: `
      <p class="lede">Para alguns ângulos, os valores exatos vêm de dois triângulos: o triângulo 45°–45°–90° (lados 1, 1, √2) e o triângulo 30°–60°–90° (lados 1, √3, 2), desenhados com hipotenusa 1 dentro do círculo trigonométrico.</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sen θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tg θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>Todo outro ângulo notável reaproveita esses números. Seu <b>ângulo de referência</b> é o ângulo agudo entre seu lado terminal e o eixo <i>x</i>; os valores têm a medida desse ângulo e os sinais das coordenadas do ponto em seu quadrante.</p>
      <p><b>Exemplo.</b> θ = ${p(M.VAL_EX)} termina no quadrante II, com ângulo de referência ${p(M.refAngle(M.VAL_EX))}. Ali <i>x</i> &lt; 0 e <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>Sinais por quadrante: no I os três são positivos; no II, só o seno; no III, só a tangente; no IV, só o cosseno. E, como o ponto está no círculo trigonométrico, todo ângulo tem ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)}, então os dois valores estão em [−1, 1].</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "Os pontos notáveis do círculo trigonométrico",
  },
  {
    kicker: '3.4', title: "Gráficos das funções seno e cosseno", sub: "o círculo, desenrolado",
    body: `
      <p class="lede">Conforme θ aumenta, o ponto no círculo trigonométrico dá voltas e mais voltas. Sua coordenada <i>y</i>, em função de θ, é a curva seno; sua coordenada <i>x</i> é a curva cosseno.</p>
      <p>As duas funções aceitam qualquer entrada real e dão saídas em [−1, 1]. As duas têm período 2π. Elas diferem em onde um ciclo começa:</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sen <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>Leia a fatia da figura em qualquer <i>x</i>: o ponto vermelho é sen <i>x</i>, o azul é cos <i>x</i>. Onde um está em máximo ou mínimo, o outro é 0.</p>
      <ul class="rules">
        <li><b>O seno é ímpar</b>: sen(−<i>x</i>) = −sen <i>x</i>, um gráfico simétrico em relação à origem.</li>
        <li><b>O cosseno é par</b>: cos(−<i>x</i>) = cos <i>x</i>, um gráfico simétrico em relação ao eixo <i>y</i>.</li>
        <li>O seno cresce em (−π/2, π/2), enquanto o ponto sobe pelo lado direito do círculo, e decresce em (π/2, 3π/2); o cosseno decresce em (0, π) e cresce em (π, 2π).</li>
      </ul>
      <p>Cada um é periódico: os zeros do seno estão em <i>k</i>π e seus máximos em π/2 + 2<i>k</i>π; os zeros do cosseno em π/2 + <i>k</i>π e seus máximos em 2<i>k</i>π.</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sen x e cos x, lado a lado",
  },
  {
    kicker: '3.5', title: "Funções senoidais", sub: "amplitude, linha média, período",
    body: `
      <p class="lede">Uma <b>função senoidal</b> é qualquer transformação do seno. O cosseno é uma: é o seno deslocado π/2 para a esquerda, ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}.</p>
      <p>Toda senoide oscila entre um máximo e um mínimo. Suas características:</p>
      <ul class="rules">
        <li><b>Linha média</b>: a reta horizontal a meio caminho entre eles, ${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}.</li>
        <li><b>Amplitude</b>: a distância da linha média a um máximo, ${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}.</li>
        <li><b>Período</b>: o comprimento de um ciclo; a <b>frequência</b> é 1/período, os ciclos por unidade de entrada.</li>
      </ul>
      <p><b>Exemplo.</b> A senoide da figura tem máximo ${M.SIN5.max} e mínimo ${M.SIN5.min} e se repete a cada ${M.SIN5.P}. Então a linha média é <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}, a amplitude (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}, a frequência 1/${M.SIN5.P}, e</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>Acompanhe a reta tangente vermelha. Acima da linha média, o gráfico é côncavo para baixo; abaixo, côncavo para cima. Ele muda de concavidade, em um <b>ponto de inflexão</b>, cada vez que cruza a linha média, que é também onde ele é mais íngreme.</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "Linha média, amplitude e período de uma senoide",
  },
  {
    kicker: '3.6', title: "Transformações de funções senoidais", sub: "quatro números moldam toda onda",
    body: `
      <p class="lede">Toda senoide pode ser escrita como ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)} (ou o mesmo com cosseno). Cada número tem uma função:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> é a amplitude, um alongamento vertical; <i>a</i> &lt; 0 também reflete o gráfico em relação à linha média.</li>
        <li><b><i>b</i></b> é uma compressão horizontal: o período passa a ser ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}.</li>
        <li><b><i>h</i></b> é o deslocamento de fase: um ciclo que começava em 0 passa a começar em <i>x</i> = <i>h</i>.</li>
        <li><b><i>d</i></b> é o deslocamento vertical: a linha média é <i>y</i> = <i>d</i>.</li>
      </ul>
      <p>O CED escreve a mesma coisa como ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)}, com <i>c</i> = −<i>h</i>. A figura transforma o ${tex.inline(String.raw`\sin x`)} cinza na curva vermelha, um número de cada vez:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>Amplitude ${M.EX6.a}, período 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}, deslocamento de fase ${p(M.EX6.c)} para a direita, linha média <i>y</i> = ${M.EX6.d}. Então a imagem é [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}], um ciclo começa em (${p(M.EX6.c)}, ${M.EX6.d}) e o primeiro máximo vem um quarto de período depois, em <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}: <i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}.</p>
      <p>Atenção à ordem dentro dos parênteses: ${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} desloca por π/4, não por π/2. Coloque <i>b</i> em evidência primeiro.</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sen x, alongada, comprimida, deslocada e elevada",
  },
  {
    kicker: '3.7', title: "Senoides em contexto e modelagem de dados", sub: "uma roda, escrita como função",
    body: `
      <p class="lede">Qualquer coisa que se repete de forma suave pode ser modelada por uma senoide. Leia o máximo, o mínimo, o período e onde um ciclo começa, e os quatro números se seguem.</p>
      <p><b>Exemplo.</b> Uma roda-gigante de raio ${W.R} m tem o centro a ${W.C} m do chão e dá uma volta a cada ${W.P} minutos. Um passageiro embarca na parte de baixo em <i>t</i> = 0.</p>
      <ul class="rules">
        <li>Ponto mais baixo ${W.C - W.R} m, mais alto ${W.C + W.R} m: linha média ${W.C}, amplitude ${W.R}.</li>
        <li>Período ${W.P} min, então <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}.</li>
        <li>O passeio começa em um mínimo, a forma de −cos, então não é preciso deslocamento de fase.</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>Após ${W.EX} minutos, <i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m. O passageiro fica acima de ${W.LEVEL} m enquanto ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)}, de <i>t</i> = ${g(M.ABOVE7[0])} a ${g(M.ABOVE7[1])} min: ${g(M.ABOVE7[1] - M.ABOVE7[0])} minutos de cada volta.</p>
      <p>A partir de <b>dados</b>, leia os mesmos números de uma tabela: metade da diferença entre o maior e o menor valor é a amplitude, a média deles é a linha média, o tempo entre dois picos é o período. A regressão senoidal de uma calculadora os ajusta por mínimos quadrados.</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "A altura de um passageiro em função do tempo",
  },
  {
    kicker: '3.8', title: "A função tangente", sub: "uma inclinação que vai ao infinito",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} é a inclinação do lado terminal. Prolongue o lado até encontrar a reta vertical <i>x</i> = 1: ele a encontra na altura tg θ.</p>
      <p>Quando θ se aproxima de π/2, o lado se levanta, o ponto de encontro sobe sem limite e o gráfico tem uma <b>assíntota vertical</b>. Sempre que cos θ = 0, em θ = π/2 + <i>k</i>π, a tangente não está definida.</p>
      <ul class="rules">
        <li>Período π, não 2π: θ e θ + π estão em uma mesma reta pela origem, então têm a mesma inclinação.</li>
        <li>Zeros em <i>k</i>π, onde sen θ = 0; imagem igual a todos os números reais.</li>
        <li>Crescente em todo intervalo entre assíntotas; ímpar, como o seno.</li>
      </ul>
      <p><b>Exemplo.</b> ${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}.</p>
      <p>A tangente se transforma como o seno: ${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} tem período ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}. Então ${tex.inline(String.raw`y = 2\tan(3x)`)} tem período π/3 e assíntotas em <i>x</i> = π/6 + <i>k</i>π/3.</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "O lado encontra x = 1 em tg θ",
  },
  {
    kicker: '3.9', title: "Funções trigonométricas inversas", sub: "de um valor de volta a um ângulo",
    body: `
      <p class="lede">O seno assume cada valor de [−1, 1] infinitas vezes, então não tem inversa como está. Mantenha um trecho que assume cada valor uma única vez, e esse trecho pode ser invertido.</p>
      ${rows(['', "domínio restrito", 'inverse', "seu domínio", "sua imagem"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "todos os reais", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)} (também ${tex.inline(String.raw`\sin^{-1}x`)}) é o ângulo em [−π/2, π/2] cujo seno é <i>x</i>. Seu gráfico é o trecho mantido do seno refletido em relação a <i>y</i> = <i>x</i>: na figura, cada ponto preto (θ, sen θ) tem um gêmeo vermelho (sen θ, θ).</p>
      <p><b>Exemplos.</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>Uma inversa desfaz apenas a sua própria imagem: ${tex.inline(String.raw`\sin(\arcsin x) = x`)} para todo <i>x</i> em [−1, 1], mas ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)}, não 5π/6.</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "arcsen como um trecho refletido do seno",
  },
  {
    kicker: '3.10', title: "Equações e inequações trigonométricas", sub: "todo ângulo que serve",
    body: `
      <p class="lede">Uma equação como sen <i>x</i> = <i>k</i> pergunta onde a curva cruza o nível <i>y</i> = <i>k</i>. Em um período há em geral duas respostas; em todos os reais, infinitas.</p>
      <p><b>Exemplo.</b> Resolva ${tex.inline(String.raw`2\sin x - 1 = 0`)} em [0, 2π). Então sen <i>x</i> = ${M.EQ.EX}. A inversa dá uma resposta, arcsen ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))}; a simetria do círculo dá a outra, π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>Em todos os reais, somando voltas inteiras: ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} ou ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)} para todo inteiro <i>k</i>.</p>
      <p>Uma <b>inequação</b> pergunta onde a curva está acima ou abaixo do nível. Entre os dois cruzamentos, o seno está acima de ${M.EQ.EX}, então em [0, 2π)</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>Na figura, o nível se move; os pontos vermelhos são as soluções de sen <i>x</i> = <i>k</i>, e as barras azuis, a solução de sen <i>x</i> ≥ <i>k</i>.</p>
      <p>As equações quadráticas no seno se fatoram como qualquer quadrática: ${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)}, então sen <i>x</i> = 1 (<i>x</i> = π/2) ou sen <i>x</i> = −1/2 (<i>x</i> = 7π/6, 11π/6): três soluções em [0, 2π).</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sen x = k, e sen x ≥ k",
  },
  {
    kicker: '3.11', title: "As funções secante, cossecante e cotangente", sub: "um sobre cada uma",
    body: `
      <p class="lede">As recíprocas das três funções completam o conjunto:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>Uma recíproca não está definida onde a original é 0 e é grande onde a original é pequena. Assim, a secante tem assíntotas verticais onde cos θ = 0, e onde cos θ = ±1 os dois gráficos se tocam. Como |cos θ| ≤ 1, |sec θ| ≥ 1: a secante nunca assume um valor estritamente entre −1 e 1.</p>
      ${rows(['', "não definida em", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "todos os reais", 'π']])}
      <p><b>Exemplos.</b> ${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}, ${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}, ${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}. E ${tex.inline(String.raw`\sec\theta = 2`)} tem as mesmas soluções que cos θ = 1/2: θ = π/3 + 2π<i>k</i> ou 5π/3 + 2π<i>k</i>.</p>
      <p>A cossecante é a secante deslocada de π/2, como o seno é o cosseno deslocado. A cotangente decresce em todo intervalo entre suas assíntotas, o contrário da tangente.</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "Representações equivalentes de funções trigonométricas", sub: "identidades: a mesma função, reescrita",
    body: `
      <p class="lede">Uma <b>identidade</b> é uma equação verdadeira para toda entrada em que os dois lados estão definidos. A primeira vem direto do círculo trigonométrico: o ponto (cos θ, sen θ) está a distância 1 da origem.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(Divida a primeira por cos² θ, ou por sen² θ, para obter as outras duas.) Na figura, o sen² <i>x</i> vermelho e o cos² <i>x</i> azul trocam de lugar, mas a barra empilhada sempre chega a 1.</p>
      <p>As <b>identidades da soma</b> e as do <b>arco duplo</b> que delas decorrem:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>Exemplo.</b> sen θ = 3/5 com θ no quadrante II. Então cos² θ = 1 − 9/25 = 16/25, e o cosseno é negativo ali, então cos θ = ${g(M.ID.c)} = −4/5. Então sen 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}, e cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}.</p>
      <p>E sen 75° = sen(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}. As identidades também reescrevem equações em outras que se resolvem: ${tex.inline(String.raw`\cos 2x = \sin x`)} vira ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)}, uma quadrática em sen <i>x</i>.</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sen² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "Trigonometria e coordenadas polares", sub: "uma distância e um ângulo",
    body: `
      <p class="lede">Um ponto pode ser nomeado por sua distância à origem (o <b>polo</b>) e pelo ângulo de seu raio: as <b>coordenadas polares</b> (<i>r</i>, θ). A trigonometria da seção 3.2 converte entre os dois sistemas.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>De polares para retangulares.</b> (3, ${p(M.POL.EX)}) é (3 cos ${p(M.POL.EX)}, 3 sen ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)}).</p>
      <p><b>De retangulares para polares.</b> (${M.RECT13[0]}, ${M.RECT13[1]}): <i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}; tg θ = −1, e o ponto está no quadrante II, então θ = ${p(M.toPolar(...M.RECT13)[1])}, não −π/4. Confira sempre o quadrante.</p>
      <p>Um ponto tem muitos nomes: (<i>r</i>, θ + 2π<i>k</i>) é o mesmo ponto, e (−<i>r</i>, θ + π) também. Um <b><i>r</i> negativo</b> significa andar para trás, sobre o raio oposto a θ: na figura, o ponto azul (${M.POL.NEG}, θ) está sempre do outro lado do polo em relação ao vermelho.</p>
      <p><b>Números complexos.</b> <i>a</i> + <i>bi</i> é o ponto (<i>a</i>, <i>b</i>) no plano complexo, então também tem uma forma polar, ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}. Por exemplo, ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}: <i>r</i> = √(1 + 3) = 2 e θ = arctg √3 = π/3.</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "Os pontos (3, θ) e (−2, θ)",
  },
  {
    kicker: '3.14', title: "Gráficos de funções polares", sub: "r como função de θ",
    body: `
      <p class="lede">Uma função polar <i>r</i> = <i>f</i>(θ) dá uma distância para cada ângulo. Trace o gráfico variando θ e avançando <i>r</i> ao longo de cada raio, ou leia-o no gráfico comum de <i>r</i> em função de θ ao lado.</p>
      <p><b>Exemplo.</b> ${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>De θ = 0 a π/2, <i>r</i> cresce de 0 a 3 (em θ = π/4) e volta a diminuir: uma pétala, no quadrante I. De π/2 a π, <i>r</i> é negativo, então cada ponto cai no raio oposto: a segunda pétala está no quadrante IV, não no II. Quatro pétalas no total, de 0 a 2π.</p>
      <p>As famílias que você precisa conhecer:</p>
      <ul class="rules">
        <li><b>Círculos</b>: <i>r</i> = <i>a</i> (centrado no polo), <i>r</i> = <i>a</i> cos θ ou <i>a</i> sen θ (passando por ele).</li>
        <li><b>Rosáceas</b>: <i>r</i> = <i>a</i> sen <i>n</i>θ ou <i>a</i> cos <i>n</i>θ, pétalas de comprimento |<i>a</i>|: <i>n</i> pétalas para <i>n</i> ímpar, 2<i>n</i> para <i>n</i> par.</li>
        <li><b>Limaçons</b>: <i>r</i> = <i>a</i> + <i>b</i> cos θ: uma covinha ou um oval quando |<i>a</i>| &gt; |<i>b</i>|, uma cardioide quando |<i>a</i>| = |<i>b</i>|, um laço interno quando |<i>a</i>| &lt; |<i>b</i>| (seção 3.15).</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "A rosácea r = 3 sen 2θ",
  },
  {
    kicker: '3.15', title: "Taxas de variação em funções polares", sub: "em direção ao polo, ou para longe dele",
    body: `
      <p class="lede">Para <i>r</i> = <i>f</i>(θ), o sinal de <i>r</i> e o sentido em que ele varia dizem se o ponto está se aproximando do polo ou se afastando dele.</p>
      <ul class="rules">
        <li><i>r</i> positivo e crescente, ou negativo e decrescente: a distância |<i>r</i>| ao polo está <b>aumentando</b>.</li>
        <li><i>r</i> positivo e decrescente, ou negativo e crescente: a distância está <b>diminuindo</b>.</li>
      </ul>
      <p>A seta vermelha da figura mostra isso: aponta para fora quando a distância cresce e para dentro quando diminui. Onde <i>r</i> tem um máximo relativo (positivo) ou um mínimo relativo (negativo), o ponto está em uma distância máxima relativa.</p>
      <p>A <b>taxa de variação média</b> de <i>r</i> em [<i>a</i>, <i>b</i>] é a inclinação da secante no gráfico <i>r</i>–θ, em unidades de <i>r</i> por radiano. Em ${tex.inline(String.raw`r = 1 + 2\cos\theta`)}:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>Isso dá cerca de ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)} por radiano. Em [0, π/2], <i>r</i> é positivo e decrescente: o ponto se move em direção ao polo. Em [2π/3, π], <i>r</i> cai de 0 a −1, uma taxa média de −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}: negativa e decrescente, então o ponto se <i>afasta</i> do polo, traçando o laço interno.</p>
      <p>Uma taxa média também estima valores: perto de θ = 0, <i>r</i> varia cerca de −4/π por radiano nesse intervalo, então <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2. (O valor verdadeiro é 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)}; a taxa não é constante.)</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ: em direção ao polo, ou para longe",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "O círculo trigonométrico: todo ponto nele está a distância 1 da origem, então x² + y² = 1. Sua circunferência é 2π, então um ângulo em radianos é o arco que ele determina.", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "O ponto de ângulo θ no círculo trigonométrico é (cos θ, sen θ). O cateto vermelho é sua altura, sen θ.", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sen θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "A função seno: ângulo na entrada, altura na saída. Uma volta inteira do ponto, 2π, é um ciclo do gráfico.", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "A reta cinza leva a altura do ponto para o lado: o ponto vermelho no gráfico está em (θ, sen θ).", facts: s => [['θ', ang(s.open)], ["sen θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sen(πx/2) + sen(πx): não é uma onda senoidal simples, mas é periódica. A cada 4 unidades ela se repete exatamente.", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "Um ciclo: o gráfico em qualquer intervalo de comprimento 4. Os dois pontos vermelhos estão a 4 de distância, então ficam sempre à mesma altura.", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "O período é o menor k com g(x + k) = g(x) para todo x. Aqui k = 4: desloque o gráfico 4 e ele cai sobre si mesmo.", facts: () => [['period', `${M.PER.P}`], ["taxa média em um período", '0']] },
  // 3.2
  radCircles: { text: "Círculos de raio 1 e 2.5 em torno do mesmo centro. Um ângulo determina arcos de comprimentos diferentes neles, proporcionais ao raio.", facts: () => [['radii', `1 e ${R2}`]] },
  radRay: { text: "O lado terminal do ângulo. Onde ele encontra o círculo de raio r, o ponto (x, y) dá sen θ = y/r, cos θ = x/r e tg θ = y/x.", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "Os arcos que o ângulo determina. No círculo trigonométrico (azul), o comprimento do arco é θ; no raio 2.5 (vermelho), é 2.5θ. Os radianos medem um ângulo em raios: θ = s/r.", facts: s => [['θ', ang(s.rad)], ["em graus", `${f(M.deg(s.rad), 1)}°`], ["arco vermelho", f(M.arc(R2, s.rad))]] },
  radTri: { text: "O triângulo retângulo sob o ponto: catetos |x| e |y|, hipotenusa r. É semelhante para todo raio, então as razões dependem apenas de θ.", facts: s => [["y/r = sen θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "O círculo trigonométrico. Um ponto nele no ângulo θ é (cos θ, sen θ), e é por isso que os dois valores estão em [−1, 1].", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "Os dezesseis ângulos notáveis: múltiplos de π/6 e π/4. Suas coordenadas são formadas por 1/2, √2/2 e √3/2, com sinais definidos pelo quadrante.", facts: () => [['count', `${M.SPECIAL.length}`], ["no quadrante I", "π/6, π/4, π/3"]] },
  valPt: { text: "O ponto no ângulo θ. Seu ângulo de referência, o ângulo agudo que seu raio forma com o eixo x, fixa o tamanho de suas coordenadas.", facts: s => [['θ', ang(s.val)], ["ângulo de referência", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ é o x do ponto (azul), sen θ é o y (vermelho). Cada um é negativo quando o cateto aponta para a esquerda ou para baixo.", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sen θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sen x: zeros em kπ, máximo 1 em π/2 + 2kπ, mínimo −1 em 3π/2 + 2kπ. Ímpar: simétrica em relação à origem.", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x: a curva seno deslocada π/2 para a esquerda. Máximo 1 em 2kπ, zeros em π/2 + kπ. Par: simétrica em relação ao eixo y.", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "Uma fatia vertical em uma entrada: o ponto vermelho é sen x, o azul é cos x. Seus quadrados sempre somam 1.", facts: s => [['x', f(s.graph)], ["sen x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sen(πx/3) + 4, uma senoide com máximo 7, mínimo 1 e período 6.", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "A linha média y = 4, a meio caminho entre 7 e 1. O gráfico a cruza a cada meio período, nos pontos de inflexão, onde é mais íngreme.", facts: () => [['midline', `y = ${M.SIN5.D}`], ["pontos de inflexão", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "A amplitude é a distância da linha média a um máximo, 3; o período é o comprimento de um ciclo, 6.", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "A reta tangente acompanha a curva. Acima da linha média ela fica acima da curva (côncava para baixo); abaixo, fica sob ela (côncava para cima).", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sen x, a função-mãe: amplitude 1, período 2π, linha média y = 0, um ciclo começando em 0.", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "A senoide transformada. a define a amplitude, b o período 2π/b, h onde um ciclo começa, d a linha média.", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "A linha média y = d e o ponto (h, d) onde um ciclo começa: sobre a linha média, subindo (para a > 0).", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "Uma roda de raio 20 m, centro a 22 m do chão, uma volta a cada 8 minutos. A altura do passageiro é uma senoide no tempo.", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "O passageiro, embarcando na parte de baixo. A barra vermelha é a altura h(t), levada para o gráfico.", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8): linha média 22, amplitude 20, período 8. Menos cosseno porque o passeio começa em um mínimo.", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "Os pontos que fixam o modelo: um mínimo e um máximo dão a linha média e a amplitude, dois mínimos dão o período.", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "O círculo trigonométrico e a reta vertical x = 1, tangente a ele em (1, 0): a reta que dá nome à tangente.", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "O lado terminal, prolongado até encontrar x = 1. Sua inclinação, e a altura em que ele encontra a reta, é tg θ = sen θ / cos θ.", facts: s => [['θ', ang(s.tan)], ["tg θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tg x: período π, zeros em kπ, crescente em cada ramo, assumindo cada valor real uma vez por ramo.", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "Assíntotas verticais onde cos x = 0: x = ±π/2, ±3π/2, …. Ali o lado é vertical e nunca encontra x = 1.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "O seno restrito a [−π/2, π/2] (preto) assume cada valor de [−1, 1] exatamente uma vez, então tem inversa. O resto (cinza) fica de fora.", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsen x: o ângulo em [−π/2, π/2] cujo seno é x. O trecho mantido do seno, refletido em relação a y = x.", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "A reta y = x. Trocar as coordenadas de cada ponto o reflete em relação a essa reta: é isso que inverter uma função faz com seu gráfico.", facts: () => [['line', "y = x"]] },
  iPair: { text: "Um ponto (θ, sen θ) do seno e seu gêmeo (sen θ, θ) em arcsen, imagens espelhadas em relação a y = x.", facts: s => [['θ', f(s.inv, 3)], ["sen θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "Um período do seno, [0, 2π]. Um nível entre −1 e 1 o cruza duas vezes nesse período.", facts: () => [['period', '2π']] },
  eLevel: { text: "O nível y = k e as soluções de sen x = k: arcsen k e π − arcsen k, trazidas para [0, 2π).", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "A solução de sen x ≥ k: as entradas em que a curva está sobre o nível ou acima dele, mostradas como intervalos azuis no eixo x.", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x, entre −1 e 1. Seus zeros viram as assíntotas da secante; seus picos e vales, os pontos em que as duas se tocam.", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x. Onde cos x é pequeno, sec x é grande; ela nunca fica estritamente entre −1 e 1.", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "Assíntotas verticais em x = π/2 + kπ, onde cos x = 0 e 1/cos x não está definido.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "Em uma entrada, cos x (azul) e sua recíproca sec x (vermelho). O produto delas é sempre 1.", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sen² x: sempre entre 0 e 1, com período π. Seus picos estão em π/2 + kπ.", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x: sen² x deslocada π/2. Onde um é 1, o outro é 0.", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1: a soma sen² x + cos² x, em todo x. É o círculo trigonométrico, x² + y² = 1, disfarçado.", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x (azul) com sen² x (vermelho) empilhado sobre ele: a barra sempre chega exatamente a 1.", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "O ponto (3, θ): 3 de distância ao longo do raio de ângulo θ. Em coordenadas retangulares, (3 cos θ, 3 sen θ).", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "O ponto (−2, θ): um r negativo anda para trás, sobre o raio oposto a θ. É o mesmo ponto que (2, θ + π).", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "O ângulo θ, medido no sentido anti-horário a partir do eixo polar (o eixo x positivo). Somar 2π nomeia o mesmo raio.", facts: s => [['θ', ang(s.coord)], ["em graus", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sen 2θ: uma rosácea de quatro pétalas de comprimento 3, traçada uma vez enquanto θ vai de 0 a 2π.", facts: () => [['petals', '4'], ["maior r", `${M.ROSE.A} em θ = π/4`]] },
  roseTrace: { text: "O ponto no ângulo θ, com o trecho que acabou de traçar. Quando r é negativo, ele fica no raio oposto a θ (cinza).", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "r em função de θ em eixos comuns: uma onda senoidal de período π. Cada arco acima do eixo é uma pétala no próprio raio; cada depressão abaixo é uma pétala do lado oposto.", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ, um limaçon. r = 3 em θ = 0; r = 0 em θ = 2π/3 e 4π/3; entre eles r é negativo e traça o laço interno.", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "O ponto e sua distância |r| ao polo. A seta vermelha aponta para fora quando |r| cresce e para dentro quando diminui.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "r = 1 + 2 cos θ em função de θ. Onde está acima do eixo e subindo, ou abaixo e descendo, o ponto se afasta do polo.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "A secante de θ = 0 a π/2: r vai de 3 a 1, então a taxa de variação média é −2/(π/2) = −4/π por radiano.", facts: () => [["taxa média", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
