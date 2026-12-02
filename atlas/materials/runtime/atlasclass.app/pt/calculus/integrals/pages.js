// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, live } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -5e-10 ? '−' : '') + Math.abs(x).toFixed(n);
const ti = s => tex.inline(s), td = s => `<div class="eq">${tex(s)}</div>`;
const al = (...rows) => td(String.raw`\begin{aligned}${rows.join(String.raw`\\`)}\end{aligned}`);   // a working, one step per line
const R = String.raw;
const sums = Object.fromEntries(M.KINDS.map(k => [k, M.sum(k, M.N2)]));
const legs = M.TABLE.t.slice(1).map((t, i) => (t - M.TABLE.t[i]) * (M.TABLE.r[i] + M.TABLE.r[i + 1]) / 2);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Integração", sub: "somando as partes",
    body: `
      <p class="lede">Uma derivada decompõe uma quantidade variável em sua taxa. Uma integral a reconstrói: soma taxa × largura, fatia por fatia, até chegar a um total.</p>
      <p>A figura coloca retângulos sob ${ti(R`y = 1 + \tfrac{x^2}{4}`)} de ${ti("x = 0")} a ${ti('4')}. Cada um é uma altura vezes uma largura; juntos, quase preenchem a região. Com ${M.N0} deles a soma é ${f(M.sum('right', M.N0), 3)}; com ${M.NS.at(-1)} é ${f(M.sum('right', M.NS.at(-1)), 3)}; no limite é exatamente a área, ${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}.</p>
      <p>Neste capítulo: o que significa a área sob o gráfico de uma taxa; como estimá-la com somas; a integral definida como limite dessas somas; o Teorema Fundamental, que transforma áreas em primitivas; e as maneiras de encontrar primitivas: as regras básicas, a substituição e a álgebra e, para o BC, a integração por partes, as frações parciais e as integrais impróprias.</p>
`,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "Retângulos preenchendo uma área",
  },
  {
    kicker: '6.1', title: "Acumulando variação", sub: "taxa × tempo, somados",
    body: `
      <p class="lede">Quando a taxa é constante, a variação é taxa × tempo: a área de um retângulo sob o gráfico da taxa. Quando a taxa varia, a variação continua sendo a área sob o gráfico.</p>
      <p>Uma partícula se move em linha reta com velocidade ${ti(R`v(t) = t(4 - t)`)} m/s durante ${ti(R`0 \le t \le 5`)}. Um eixo está em m/s e o outro em s, então a área está em metros.</p>
      <table class="data">
        <tr><th>trecho</th><th>área</th><th>significado</th></tr>
        <tr><td>0 a 4 s, acima</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>${f(M.FWD1)} m para a frente</td></tr>
        <tr><td>4 a 5 s, abaixo</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>${f(M.BACK1)} m para trás</td></tr>
      </table>
      <p>A área abaixo do eixo conta como variação negativa. O <b>deslocamento</b> é ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m; a <b>distância percorrida</b> conta ambas como positivas, ${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m.</p>
      <p>O ponto vermelho na reta numérica está sempre na área com sinal acumulada até agora: ele avança enquanto o gráfico está acima do eixo e volta em ${ti("t = 4")}, onde ${ti('v')} muda de sinal.</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "A velocidade e a distância que ela soma",
  },
  {
    kicker: '6.2', title: "Somas de Riemann", sub: "retângulos e trapézios",
    body: `
      <p class="lede">Para estimar uma área, divida ${ti("[a, b]")} em partes, coloque um retângulo ou um trapézio em cada uma e some suas áreas.</p>
      <p>Sob ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} em ${ti('[0, 4]')} com ${M.N2} partes de largura 1 (área exata ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>soma</th><th>altura de cada parte</th><th>valor</th><th></th></tr>
        <tr><td>à esquerda</td><td>${ti('f')} na extremidade esquerda</td><td>${f(sums.left)}</td><td>por baixo</td></tr>
        <tr><td>à direita</td><td>${ti('f')} na extremidade direita</td><td>${f(sums.right)}</td><td>por cima</td></tr>
        <tr><td>ponto médio</td><td>${ti('f')} no meio</td><td>${f(sums.midpoint)}</td><td>por baixo</td></tr>
        <tr><td>trapézio</td><td>as duas extremidades, em média</td><td>${f(sums.trapezoid)}</td><td>por cima</td></tr>
      </table>
      <p>${ti('f')} é <b>crescente</b>, então as somas à esquerda ficam abaixo e as somas à direita ficam acima. Ela tem <b>concavidade para cima</b>, então os trapézios ficam acima da curva e a soma do ponto médio é pequena demais. (Decrescente ou com concavidade para baixo: o inverso.)</p>
      <p>Uma tabela pode ter larguras desiguais: use cada uma. A água entra a ${ti('R(t)')} L/min:</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>Trapézios de larguras ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')}: ${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} litros.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "Esquerda, direita, ponto médio, trapézio",
  },
  {
    kicker: '6.3', title: "A integral definida", sub: "o limite das somas",
    body: `
      <p class="lede">Mais partes, e mais finas, dão uma estimativa melhor. A integral definida é aquilo a que as somas se aproximam quando as partes encolhem até quase nada.</p>
      <p>Como soma à direita em notação sigma, com ${ti(R`\Delta x = \tfrac{b-a}{n}`)} e ${ti(R`x_i = a + i\,\Delta x`)}:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>Para uma ${ti('f')} contínua o limite existe, e as somas à esquerda, à direita e do ponto médio chegam a ele. Sob ${ti(R`1 + \tfrac{x^2}{4}`)} em ${ti('[0, 4]')}:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>soma à direita</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>Leia um limite de trás para a frente, identificando suas partes:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} diz ${ti("b - a = 4")}, e ${ti(R`x_i = \tfrac{4i}{n}`)} diz ${ti("a = 0")}: é ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}. Começando em ${ti("a = 1")}, em vez disso, ${ti(R`x_i = 1 + \tfrac{4i}{n}`)}, a mesma soma é ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "Dobrando as partes",
  },
  {
    kicker: '6.4', title: "Funções de acumulação", sub: "o Teorema Fundamental, parte um",
    body: `
      <p class="lede">Deixe o limite superior se mover e a integral vira uma função: a área acumulada até agora.</p>
      <p>O gráfico de cima é ${ti('f')}: um semicírculo de raio 2 em ${ti('[-2, 2]')}, depois segmentos até ${ti('(4, -2)')} e ${ti('(6, 0)')}. Abaixo dele está ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}.</p>
      <p>Um pequeno trecho ${ti('h')} adiante, a área cresceu cerca de ${ti(R`f(x)\,h`)}: ${ti('g')} sobe à taxa ${ti('f(x)')}. Esse é o <b>Teorema Fundamental do Cálculo</b>:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>Então ${ti(R`g(2) = 2\pi`)} (metade do disco) e ${ti(R`g'(1) = f(1) = \sqrt3`)}; a tangente azul a ${ti('g')} tem inclinação ${ti('f(x)')}.</p>
      <p>Com uma função ${ti('u(x)')} como limite superior, a regra da cadeia acrescenta um fator ${ti(R`u'(x)`)}. Para ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "A área até agora e sua inclinação",
  },
  {
    kicker: '6.5', title: "Lendo uma função de acumulação", sub: "o que f diz sobre g",
    body: `
      <p class="lede">Como ${ti(R`g' = f`)}, o gráfico de ${ti('f')} é o gráfico da inclinação de ${ti('g')}, e tudo o que vimos nos capítulos de derivadas pode ser lido nele.</p>
      <table class="data">
        <tr><th>o gráfico de ${ti('f')} está</th><th>então ${ti('g')} está</th></tr>
        <tr><td>acima do eixo</td><td>crescendo</td></tr>
        <tr><td>passando de + para −</td><td>em um máximo relativo</td></tr>
        <tr><td>crescendo (${ti(R`g'' = f' > 0`)})</td><td>com concavidade para cima</td></tr>
        <tr><td>mudando de sentido (um máximo ou mínimo de ${ti('f')})</td><td>em um ponto de inflexão</td></tr>
      </table>
      <p>Aqui ${ti('g')} cresce em ${ti('(-2, 2)')} e decresce em ${ti('(2, 6)')}: seu máximo é ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}. Para o mínimo absoluto, compare as extremidades, ${ti("g(-2) = 0")} e ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}: é 0, em ${ti("x = -2")}.</p>
      <p>${ti('f')} cresce em ${ti('(-2, 0)')} e ${ti('(4, 6)')}, onde ${ti('g')} tem concavidade para cima, e decresce em ${ti('(0, 4)')}, onde tem concavidade para baixo. As mudanças de sentido de ${ti('f')} em ${ti("x = 0")} e ${ti('4')} são os pontos de inflexão de ${ti('g')}.</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "O máximo e as curvaturas",
  },
  {
    kicker: '6.6', title: "Propriedades das integrais definidas", sub: "dividir, inverter, multiplicar por constante",
    body: `
      <p class="lede">As integrais definidas se somam, se multiplicam por constantes e se invertem como as áreas com sinal devem fazer.</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>sem largura, sem área</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>limites invertidos trocam o sinal</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>partes adjacentes se somam</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>constantes e somas saem da integral</td></tr>
      </table>
      <p>A divisão vale para qualquer ${ti('c')}: na figura ${ti('c')} desliza, e as partes vermelha e azul sempre somam o mesmo total.</p>
      <p>Para esta ${ti('f')}, o semidisco dá ${ti(R`\int_{-2}^{2} f = 2\pi`)} e o triângulo abaixo dá ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)}, então ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} e ${ti(R`\int_{6}^{2} f = 4`)}. Multiplicando e somando:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>A constante 1 integra para a largura do intervalo, 8, e não para 1.</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "Divida em qualquer c",
  },
  {
    kicker: '6.7', title: "O Teorema Fundamental, parte dois", sub: "áreas a partir de primitivas",
    body: `
      <p class="lede">Para encontrar uma área exata você não precisa do limite das somas: qualquer primitiva serve. Se ${ti(R`F' = f`)} e ${ti('f')} é contínua em ${ti("[a, b]")},</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>Por quê: ${ti(R`G(x) = \int_a^x f`)} é uma primitiva (parte um), com ${ti("G(a) = 0")}; qualquer outra é ${ti("G + C")}, e ${ti('C')} se cancela na diferença.</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>Na figura, a área vermelha sob ${ti('x^2')} cresce de ${ti("x = 1")}, e o aumento vermelho ${ti('F(b) - F(a)')} à direita cresce junto. A curva ${ti(R`\tfrac{x^3}{3} + C`)} sobe e desce conforme ${ti('C')} muda; o aumento nunca muda.</p>
      <p>Lido ao contrário, este é o <b>teorema da variação líquida</b>, ${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}: se ${ti(`F(1) = ${M.T7.F1}`)} e ${ti(R`F'(x) = x^2`)}, então ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}.</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "A área é a variação",
  },
  {
    kicker: '6.8', title: "Primitivas", sub: "desfazendo a derivada",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} significa ${ti(R`F' = f`)}. O ${ti("+ C")} importa: todo deslocamento vertical de ${ti('F')} tem a mesma derivada.</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>Somas e múltiplos constantes são integrados termo a termo:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>A figura desenha cinco membros dessa família. Em cada ${ti('x')} suas tangentes são paralelas, todas com inclinação ${ti("x^2 - 1")}: elas só diferem na altura. Mais um dado escolhe uma curva: ${ti(`F(0) = ${M.C8}`)} dá ${ti(`C = ${M.C8}`)}, a vermelha.</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "Uma inclinação, muitas alturas",
  },
  {
    kicker: '6.9', title: "Substituição", sub: "a regra da cadeia, ao contrário",
    body: `
      <p class="lede">A regra da cadeia diz ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}. Então, quando o integrando tem essa forma, faça ${ti("u = g(x)")} e ${ti(R`du = g'(x)\,dx`)}:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>Mude também os limites, de valores de ${ti('x')} para valores de ${ti('u')}. Com ${ti("u = x^2")}:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>Por quê: uma faixa de largura ${ti('dx')} em ${ti('x')} vai parar em ${ti("u = x^2")} esticada para a largura ${ti(R`du = 2x\,dx`)}. O fator ${ti('2x')} é exatamente esse esticamento, então as faixas azuis têm a mesma área e as áreas vermelhas se enchem juntas.</p>
      <p>Uma constante que falta pode ser corrigida, ${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)}; um ${ti('x')} que falta não pode.</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "A mesma área, em x e em u",
  },
  {
    kicker: '6.10', title: "Divisão e completar quadrados", sub: "reescreva, depois integre",
    body: `
      <p class="lede">Algumas funções racionais não se encaixam em nenhuma regra como estão; um pouco de álgebra antes as transforma em funções que se encaixam. <b>Divisão de polinômios</b>, quando o grau do numerador é maior ou igual ao do denominador:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>Acima, a camada vermelha sobre ${ti("x + 1")} se solta: é só ${ti(R`\tfrac{1}{x+1}`)}.</p>
      <p><b>Completar o quadrado</b>, para um denominador quadrático sem raízes reais, então ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>Abaixo: ${ti(R`\tfrac{4}{x^2+4}`)} desliza 1 para a esquerda até ${ti(R`\tfrac{4}{x^2+2x+5}`)}. Completar o quadrado é um deslocamento.</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "Um quociente mais um resto; um deslocamento",
  },
  {
    kicker: "6.11 · BC", title: "Integração por partes", sub: "a regra do produto, ao contrário",
    body: `
      <p class="lede">A regra do produto ${ti(R`(uv)' = u'v + uv'`)}, integrada e reorganizada, dá</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>Escolha ${ti('u')} para ficar mais simples ao derivar e ${ti('dv')} fácil de integrar. Para ${ti(R`\int_0^1 xe^x\,dx`)} tome ${ti("u = x")}, ${ti(R`dv = e^x dx`)}, então ${ti("du = dx")}, ${ti(R`v = e^x`)}:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>A figura traça ${ti(R`(u, v) = (x, e^x)`)}. A curva divide o retângulo ${ti('uv')} em ${ti(R`\int v\,du`)} abaixo (vermelho) e ${ti(R`\int u\,dv`)} ao lado (azul): em ${ti("x = 1")}, ${ti("(e - 1) + 1 = e")}.</p>
      <p>A mesma escolha funciona para ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}. Para ${ti(R`\int \ln x\,dx`)}, tome ${ti(R`u = \ln x`)}, ${ti("dv = dx")}.</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv, dividido pela curva",
  },
  {
    kicker: "6.12 · BC", title: "Frações parciais", sub: "separe, depois use logaritmos",
    body: `
      <p class="lede">Se o denominador se fatora em fatores lineares distintos, a função se divide em frações simples, cada uma integrando para um logaritmo.</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>Escolha ${ti('x')} para eliminar um termo: ${ti("x = 0")} dá ${ti("3 = 3A")}, então ${ti("A = 1")}; ${ti("x = -3")} dá ${ti("3 = -3B")}, então ${ti("B = -1")}.</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>Na figura, o ${ti(R`\tfrac1x`)} vermelho e o ${ti(R`-\tfrac{1}{x+3}`)} azul se somam, altura a altura, à curva preta: a barra vermelha sobe, a barra azul desce, e elas terminam sobre a curva. A área cinza é ${ti(R`\ln 2`)}. (Se o grau do numerador não for menor que o do denominador, divida primeiro.)</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "Duas partes simples, uma curva",
  },
  {
    kicker: "6.13 · BC", title: "Integrais impróprias", sub: "uma região infinita, uma área finita?",
    body: `
      <p class="lede">Uma integral sobre um intervalo infinito, ou de uma função que explode, é definida como um limite. Se o limite existe, a integral <b>converge</b>; se não, ela <b>diverge</b>.</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>As duas curvas parecem iguais, mas na figura de baixo a área vermelha acumulada se estabiliza em 1, enquanto a azul continua subindo. Em ${ti(`b = ${M.B13}`)} elas valem ${f(M.area2(M.B13), 3)} e ${f(M.area1(M.B13), 3)}; ${ti(R`\ln b`)} ultrapassa qualquer limite, só que devagar. Em geral, ${ti(R`\int_1^\infty x^{-p}\,dx`)} converge exatamente quando ${ti("p > 1")}.</p>
      <p>Quando a função é ilimitada em um extremo, tome o limite nele:</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "Uma área converge, outra não",
  },
  {
    kicker: '6.14', title: "Escolhendo uma técnica", sub: "leia primeiro o integrando",
    body: `
      <p class="lede">Antes de integrar, observe a forma do integrando; em geral ela indica o método.</p>
      <table class="data">
        <tr><th>integrando</th><th>método</th><th>primitiva</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>Verifique nesta ordem: uma regra básica (depois de expandir, se preciso); uma função vezes a derivada de sua função interna; uma função racional com grau do numerador ≥ grau do denominador; um denominador quadrático sem raízes reais; no BC, um produto de tipos diferentes ou um denominador com fatores lineares distintos.</p>
      <p>Cuidado com os casos parecidos: ${ti(R`\frac{2x}{x^2+1}`)} é uma substituição (um logaritmo), mas ${ti(R`\frac{1}{x^2+1}`)} é um arco tangente.</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "Seis integrandos, seis métodos",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "A função integrada, f(x) = 1 + x²/4 em [0, 4]. Ela é crescente e côncava para cima nesse intervalo, o que decide quais somas superestimam. A área exata sob ela é 28/3.", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["área exata", f3(M.EXACT)]] },
  slabsR: { text: "Cada faixa é um termo da soma: uma altura vezes uma largura Δx. A altura vem da extremidade esquerda, da direita ou do meio do seu pedaço; um trapézio usa as duas extremidades. Mais pedaços, menor o erro.", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "A velocidade v(t) = t(4 − t) m/s. Acima do eixo, a partícula se move para frente; abaixo, para trás. A área sob a curva, contando a área abaixo do eixo como negativa, é o deslocamento.", facts: () => [["área de 0 a 4 s", `+${f3(M.FWD1)} m`], ["área de 4 a 5 s", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "O instante até o qual a área foi varrida. A taxa aqui é a rapidez com que a área, e portanto a posição, está variando.", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["área até agora", `${f3(M.X1(t))} m`]]; } },
  track: { text: "Onde a partícula está: a área com sinal de 0 até agora. Ela avança enquanto v > 0, para em t = 4 e volta.", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["distância percorrida até agora", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f: um semicírculo de raio 2 centrado na origem, depois um segmento de (2, 0) a (4, −2) e outro de volta até (6, 0). A área acima do eixo soma em g; a área abaixo subtrai.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["área acima", '2π'], ["área abaixo", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt de −2 até x, a área com sinal até agora. O cinza é o gráfico inteiro; o vermelho é a parte já varrida.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "A tangente a g em x. Sua inclinação é f(x), lida direto no gráfico acima: o Teorema Fundamental do Cálculo, d/dx ∫ f(t) dt = f(x).", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["inclinação de g (numérica)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g tem seu máximo onde f passa de positiva para negativa (x = 2), e pontos de inflexão onde f muda de sentido (x = 0, seu pico, e x = 4, seu ponto mais baixo).", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["mínimo absoluto", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "A mesma f: um semicírculo, depois um triângulo abaixo do eixo.", facts: () => [["∫ de −2 a 2", `2π ≈ ${f3(2 * Math.PI)}`], ["∫ de 2 a 6", '−4'], ["∫ de −2 a 6", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "Divida [−2, 6] em c: a integral de −2 a c (vermelho) mais a integral de c a 6 (azul) é o todo, onde quer que c esteja.", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["∫ de −2 a c", f3(l)], ["∫ de c a 6", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x². A área vermelha vai de a = 1 até b.", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["área (Simpson)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C. Qualquer C dá uma primitiva de x²; a figura fica mudando esse valor.", facts: s => [["C agora", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "O aumento de F de x = a até x = b. Ele é igual à área sob f, e C, que eleva as duas extremidades igualmente, se cancela.", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["em b = 2", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "As primitivas de x² − 1 diferem por uma constante: cada uma é x³/3 − x deslocada para cima ou para baixo. Em qualquer x, suas tangentes são paralelas.", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["inclinação de cada uma", f3(M.f8(x))], ["C mostrado", '−2, −1, 0, 1, 2']] } },
  picked: { text: "Uma condição inicial escolhe um membro: F(0) = 1 dá 0 − 0 + C = 1, então F(x) = x³/3 − x + 1.", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "A integral como escrita, em x: 2x cos(x²) de 0 a √(π/2).", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["área até agora", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "Depois de u = x²: cos u de 0 a π/2. Sua área até agora é sen u.", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["área até agora, sen u", f3(Math.sin(x * x))]]; } },
  strips: { text: "Uma faixa de largura dx em x, e onde ela cai em u: em x², com largura (x + dx)² − x² ≈ 2x dx. Mais alta e mais fina, ou mais baixa e mais larga: a mesma área.", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["largura em x", f3(x2 - x)], ["largura em u", f3(x2 * x2 - x * x)], ["área em x", f3(M.simpson(M.h9, x, x2, 40))], ["área em u", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "Divisão longa: (x² + 2x + 2) ÷ (x + 1) = x + 1, resto 1. A reta azul é o quociente x + 1; a camada vermelha é 1/(x + 1).", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4, então a curva é 4/(u² + 4) deslocada 1 para a esquerda, e sua integral é um arco tangente.", facts: s => [["deslocamento agora", f(M.shift10(s.c))], ["∫ de −1 a 1", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "A curva traçada por (u, v) = (x, eˣ) quando x vai de 0 a 1.", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "O retângulo com vértice em (u, v) tem área uv. A curva o divide em ∫ v du (vermelho, sob a curva) e ∫ u dv (azul, ao lado dela). Isso é a integração por partes, em forma de imagem.", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "O integrando 3/(x(x + 3)), a soma das duas partes. A área cinza de 1 a 3 é ln 2.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["∫ de 1 a 3", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x: a parte A/x com A = 1, encontrada ao pôr x = 0 em 3 = A(x + 3) + Bx.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["∫ de 1 a 3", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3): a parte B/(x + 3) com B = −1, encontrada ao pôr x = −3.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["∫ de 1 a 3", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x. A área de 1 a b é ln b, que cresce sem limite: ∫ de 1 a ∞ diverge.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["quando b → ∞", '∞']]; } },
  inv2: { text: "y = 1/x². A área de 1 a b é 1 − 1/b, que nunca passa de 1: ∫ de 1 a ∞ converge para 1.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["quando b → ∞", '1']]; } },
  tally: { text: "As duas áreas como funções de b. 1 − 1/b se aproxima da reta vermelha em 1; ln b continua subindo.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["em b = 1000", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "Um integrando por vez, cada um se transformando no seguinte. A área sombreada é sua integral de 0 a 3.", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["∫ de 0 a 3", f3(p.val)]]; } },
};
