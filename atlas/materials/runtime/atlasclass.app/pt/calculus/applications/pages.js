// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Aplicações da integração", sub: "somando fatias",
    body: `
      <p class="lede">Uma integral definida soma fatias finas. Mude o que é uma fatia, e a mesma integral mede uma média, uma variação líquida, uma área, um volume ou um comprimento.</p>
      <p>A figura gira a região entre ${tex.inline(String.raw`y = \sqrt{x}`)} e ${tex.inline(String.raw`y = x/2`)} em torno da reta <i>y</i> = −1. Cada fatia do sólido é uma <b>arruela</b>, um disco com um furo, de espessura ${tex.inline('dx')}, com raio externo ${tex.inline(String.raw`R = \sqrt{x} + 1`)} e interno ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}. Some todas:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>Cada página deste capítulo segue os mesmos três passos:</p>
      <ul class="rules">
        <li>desenhe uma fatia e escreva seu tamanho em termos de <i>x</i> (ou <i>y</i>)</li>
        <li>encontre onde as fatias começam e terminam</li>
        <li>integre o tamanho da fatia nesse intervalo</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Uma região transformada em sólido",
  },
  {
    kicker: '8.1', title: "Valor médio", sub: "a altura com a mesma área",
    body: `
      <p class="lede">O <b>valor médio</b> de <i>f</i> em [<i>a</i>, <i>b</i>] é a altura do retângulo sobre [<i>a</i>, <i>b</i>] com a mesma área da região sob <i>f</i>:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>Para ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)} em [0, 3]: ${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}, então ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}.</p>
      <p>Por quê: amostre <i>f</i> no meio de <i>n</i> partes iguais e tire a média. A média é uma soma de Riemann dividida por <i>b</i> − <i>a</i>, então tende à fórmula da integral:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>média</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>Como <i>f</i> é contínua, ela atinge sua média em algum ponto (o Teorema do Valor Médio para integrais): ${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} em ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}. Não confunda com a <i>taxa de variação</i> média, ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)}.</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "Tirando a média de cada vez mais amostras",
  },
  {
    kicker: '8.2', title: "Movimento ao longo de uma reta", sub: "deslocamento e distância total",
    body: `
      <p class="lede">Integre a velocidade para obter a variação da posição. Integre a rapidez, |<i>v</i>|, para obter a distância percorrida.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>Uma partícula tem ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s em 0 ≤ <i>t</i> ≤ 4, partindo de <i>x</i> = 0. Ela é zero em <i>t</i> = 1 e <i>t</i> = 3, onde a partícula inverte o sentido. Divida nesses pontos:</p>
      <table class="data">
        <tr><th>intervalo</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>movimento</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>Deslocamento</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m: o trecho para trás cancela um trecho para a frente. <b>Distância</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m: todos os trechos contam. A partícula termina em <i>x</i> = ${f(M.px(4))}.</p>
      <p>O mesmo vale um nível abaixo: ${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}.</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "Área com sinal sob v(t)",
  },
  {
    kicker: '8.3', title: "Acumulação em contexto", sub: "taxa de entrada, taxa de saída",
    body: `
      <p class="lede">Uma quantidade que começa em um valor conhecido e varia a uma taxa conhecida: valor inicial mais a integral da taxa.</p>
      <p>Um tanque contém ${M.TK.A0} L em <i>t</i> = 0. A água entra a ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} e escoa a ${tex.inline(String.raw`D(t) = 1 + t`)}, ambos em litros por minuto, para 0 ≤ <i>t</i> ≤ ${M.TK.T}.</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>Verificação das unidades: L/min × min = L. Em <i>t</i> = ${M.TK.T}: ${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L.</p>
      <p><b>Quando o tanque está mais cheio?</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)}, que é zero em <i>t</i> = ${M.TK_TMAX} e muda de + para −. Compare com as extremidades:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>A área azul (entrada maior que saída) adiciona água; a área vermelha a retira.</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "Um tanque enchendo e esvaziando",
  },
  {
    kicker: '8.4', title: "Área entre curvas", sub: "superior menos inferior, em x",
    body: `
      <p class="lede">Divida a região em faixas verticais. Cada uma tem altura (topo − base) e largura ${tex.inline('dx')}; some todas.</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} e ${tex.inline(String.raw`y = x^2`)} se encontram onde ${tex.inline(String.raw`4x - x^2 = x^2`)}: em <i>x</i> = 0 e <i>x</i> = 2. Entre esses pontos, teste <i>x</i> = 1: 3 contra 1, então ${tex.inline(String.raw`4x - x^2`)} está por cima.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>Topo menos base nunca é negativo, então a área também não é, mesmo onde a região passa abaixo do eixo <i>x</i>. Os limites vêm de onde as curvas se encontram, não de onde cruzam o eixo.</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "Uma faixa varrendo a região",
  },
  {
    kicker: '8.5', title: "Área em y", sub: "direita menos esquerda",
    body: `
      <p class="lede">Quando as curvas são dadas como <i>x</i> em função de <i>y</i>, divida horizontalmente: comprimento (direita − esquerda), espessura ${tex.inline('dy')}.</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} e ${tex.inline(String.raw`x = y + 2`)} se encontram onde ${tex.inline(String.raw`y^2 = y + 2`)}: <i>y</i> = −1 e <i>y</i> = 2. A reta está à direita.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p>Em <i>x</i>, isso exige duas integrais, porque a borda inferior muda em <i>x</i> = 1 (de ${tex.inline(String.raw`-\sqrt{x}`)} para a reta):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>Escolha a variável cujas faixas sempre ficam entre as mesmas duas curvas.</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "Faixas em y",
  },
  {
    kicker: '8.6', title: "Mais de dois cruzamentos", sub: "divida onde as curvas se cruzam",
    body: `
      <p class="lede">Se as curvas se cruzam dentro do intervalo, topo e base se trocam ali. Divida em cada cruzamento ou integre |<i>f</i> − <i>g</i>|.</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} e ${tex.inline(String.raw`g(x) = x`)} se encontram onde ${tex.inline(String.raw`x^3 - 4x = 0`)}: <i>x</i> = −2, 0, 2. Em [−2, 0], <i>f</i> está por cima (em <i>x</i> = −1: 2 contra −1); em [0, 2], é <i>g</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>Sem dividir, as duas partes se cancelam:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>Na calculadora, integre o valor absoluto; à mão, encontre antes todos os cruzamentos.</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "Duas partes que se cancelam",
  },
  {
    kicker: '8.7', title: "Seções transversais: quadrados e retângulos", sub: "placas apoiadas em uma base",
    body: `
      <p class="lede">Um sólido cujas seções têm área conhecida <i>A</i>(<i>x</i>) tem volume ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}: cada bloco é área × espessura.</p>
      <p>A base é a região sob ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)}, acima do eixo <i>x</i>. Seções perpendiculares ao eixo <i>x</i> são <b>quadrados</b> apoiados na base, então cada lado é a largura da base naquele ponto, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>Para <b>retângulos</b> cuja altura é metade da base, ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} e ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}.</p>
      <p>O lado é a distância através da base (topo − base), nunca uma altura acima do chão.</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "Placas quadradas sobre uma base",
  },
  {
    kicker: '8.8', title: "Seções transversais: triângulos e semicírculos", sub: "mesma base, outras formas",
    body: `
      <p class="lede">Só a fórmula da área muda. Escreva-a em termos do lado <i>s</i>(<i>x</i>) através da base e depois integre.</p>
      <table class="data">
        <tr><th>seção transversal</th><th>área</th><th><i>V</i> nesta base</th></tr>
        ${row("quadrado, lado <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("triângulo equilátero, lado <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("triângulo retângulo isósceles, cateto <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("semicírculo, diâmetro <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>Mesma base de antes, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}, então cada volume é o fator vezes ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>Um semicírculo de diâmetro <i>s</i> tem raio <i>s</i>/2, então sua área é ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}. Usar <i>s</i> como raio é o deslize mais comum.</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "Triângulos e semicírculos",
  },
  {
    kicker: '8.9', title: "O método dos discos", sub: "girando uma região em torno de um eixo",
    body: `
      <p class="lede">Gire uma região em torno de um eixo que ela toca em todo o seu comprimento. Cada fatia perpendicular ao eixo é um <b>disco</b> de área ${tex.inline(String.raw`\pi R^2`)}.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>A região sob ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4, girada em torno do eixo <i>x</i>: o raio em <i>x</i> é a altura da curva, ${tex.inline(String.raw`R = \sqrt{x}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b>Em torno do eixo <i>y</i></b>, divida horizontalmente e integre em <i>y</i>. A região entre ${tex.inline(String.raw`x = y^2`)} e o eixo <i>y</i>, 0 ≤ <i>y</i> ≤ 2, gera discos de raio ${tex.inline('y^2')}: ${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}.</p>
      <p>As fatias são sempre perpendiculares ao eixo, então você integra ao longo dele.</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "Discos em torno do eixo x",
  },
  {
    kicker: '8.10', title: "Discos em torno de outros eixos", sub: "o raio é a distância até o eixo",
    body: `
      <p class="lede">Para qualquer eixo, o raio é a distância do eixo até a curva: ${tex.inline(String.raw`|f(x) - k|`)} para a reta <i>y</i> = <i>k</i>, ${tex.inline(String.raw`|h - x(y)|`)} para <i>x</i> = <i>h</i>.</p>
      <p>Gire a mesma região (sob ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4) em torno da reta vertical <i>x</i> = 4. As fatias são horizontais, então integre em <i>y</i> de 0 a 2. Na altura <i>y</i>, a região vai da curva, ${tex.inline(String.raw`x = y^2`)}, até o eixo, <i>x</i> = 4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>A região toca o eixo ao longo de todo o seu lado (<i>x</i> = 4, 0 ≤ <i>y</i> ≤ 2), então não há furo: discos, não arruelas.</p>
      <p>Escreva o raio como (mais distante) − (mais próximo) para que o resultado seja positivo; elevar ao quadrado esconde um erro de sinal, mas não uma distância errada.</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "Discos em torno de x = 4",
  },
  {
    kicker: '8.11', title: "O método das arruelas", sub: "um disco com um furo",
    body: `
      <p class="lede">Quando a região não toca o eixo, cada fatia é uma <b>arruela</b>: um disco externo menos um interno.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>A região entre ${tex.inline(String.raw`y = \sqrt{x}`)} e ${tex.inline(String.raw`y = x/2`)} (elas se encontram em <i>x</i> = 0 e 4), em torno do eixo <i>x</i>. O raio externo é a curva mais distante, ${tex.inline(String.raw`R = \sqrt{x}`)}; o interno é a mais próxima, ${tex.inline(String.raw`r = x/2`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>Eleve cada raio ao quadrado e depois subtraia. ${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} dá ${f(M.WX.minusSquared)}, o volume de um sólido diferente.</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "Arruelas em torno do eixo x",
  },
  {
    kicker: '8.12', title: "Arruelas em torno de outros eixos", sub: "meça cada raio a partir do eixo",
    body: `
      <p class="lede">Meça os dois raios a partir do eixo de rotação, não do eixo <i>x</i>.</p>
      <p>A mesma região, girada em torno de <i>y</i> = −1. A reta está abaixo da região, então some 1 a cada altura:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p>O dobro do volume da arruela em torno do eixo <i>x</i>: o furo e o anel cresceram.</p>
      <p>Em torno de <i>y</i> = 2, acima da região, os papéis se invertem. A reta <i>y</i> = <i>x</i>/2 agora está mais distante: ${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}, ${tex.inline(String.raw`r = 2 - \sqrt{x}`)} e ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}.</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Arruelas em torno de y = −1",
  },
  {
    kicker: "8.13 · BC", title: "Comprimento de arco", sub: "e distância percorrida",
    body: `
      <p class="lede">Um pedaço curto de uma curva é quase reto: ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}. Some os pedaços:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>Para ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)} em [0, 3], ${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>Cordas por baixo: todo polígono é mais curto que a curva e se aproxima dela.</p>
      <table class="data"><tr><th>cordas</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>comprimento</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>Uma partícula em ${tex.inline(String.raw`(x(t), y(t))`)} percorre ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)}, a integral de sua velocidade escalar. Com <i>x</i> = <i>t</i>, ${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)}, a velocidade escalar é ${tex.inline(String.raw`\sqrt{1 + t}`)} e ela percorre os mesmos ${g(M.AL.len)} até <i>t</i> = 3.</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "Cordas se aproximando de uma curva",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "A função cuja média é calculada e a área sob ela em [0, 3], 7.5.", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f amostrada no ponto médio de n partes iguais. Sua média é (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx: uma soma de Riemann sobre a largura.", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["média das amostras", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "A reta vermelha é a média das amostras; ela se estabiliza no valor médio, 2.5. O ponto é onde f o atinge, x = c.", facts: s => [["média atual", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3: positiva (movimento para a frente) antes de t = 1 e depois de t = 3, negativa entre esses instantes.", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "A área acima do eixo conta o movimento para a frente; a área abaixo, o movimento para trás. Com sinal, dão o deslocamento; todas positivas, a distância percorrida.", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "A posição da partícula é x(0) mais a área com sinal até o momento. Ela inverte o sentido onde v = 0.", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "Duas taxas em litros por minuto. Onde se cruzam (t = 4), a quantidade deixa de subir e começa a cair.", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "A área entre as curvas é a variação líquida de água: azul onde R > D (ganho), vermelha onde D > R (perda).", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "Quantidade = quantidade inicial + variação líquida. Máximo em t = 4, onde R − D passa de positivo a negativo.", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `${f(M.TK_MAX, 2)} L em t = 4`]]; } },
  axCurves: { text: "Em cima y = 4x − x², embaixo y = x². Elas se encontram em x = 0 e x = 2, que são os limites.", facts: () => [['meet', "x = 0, 2"], ["superior − inferior", "4x − 2x²"]] },
  axRegion: { text: "A área até agora é a integral de (em cima − embaixo) de 0 a x.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["área até agora", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "Uma faixa vertical: altura (em cima − embaixo), largura dx. Sua área é (f − g) dx.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² abre para a direita; a reta x = y + 2 fica à direita dela entre y = −1 e y = 2.", facts: () => [['meet', '(1, −1), (4, 2)'], ["direita − esquerda", "y + 2 − y²"]] },
  ayRegion: { text: "Somada em y, uma integral basta. Somada em x, precisa de duas, divididas em x = 1.", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["área até agora", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "Uma faixa horizontal: comprimento (direita − esquerda), espessura dy.", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x e g(x) = x se cruzam três vezes: x = −2, 0, 2.", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "Vermelho: f em cima. Azul: g em cima. A integral com sinal de f − g conta o azul como negativo, então os dois se cancelam.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["∫(f − g) dx até agora", f(M.mxSigned(x))], ["∫|f − g| dx até agora", f(M.mxAbs(x))]]; } },
  mStrip: { text: "Uma faixa sempre vai da curva inferior à superior, seja qual for.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["por cima", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "A base fica no chão: a região entre y = 2 − x²/2 e o eixo x. Sua largura em x é o lado do quadrado ali.", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 a 2"]] },
  sqSlabs: { text: "Lâminas de espessura dx e volume s² dx. No limite, sua soma é a integral.", facts: () => [["placas mostradas", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "A seção transversal em x: um quadrado de lado s(x).", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "Triângulos equiláteros apoiados na base: área (√3/4)s².", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "Semicírculos apoiados na base, com diâmetro s: raio s/2, área (π/8)s².", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "A mesma largura s(x) no mesmo x, com duas formas diferentes sobre ela.", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "A região girada uma volta completa em torno do eixo x. Seu volume é π∫R² dx com R = √x.", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "A região sob y = √x de 0 a 4. Ela toca o eixo em todo o seu comprimento, então as fatias são discos completos.", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "Um disco em x: raio √x, área πx, volume πx dx.", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "aguardando o fim da rotação"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "A região girada em torno da reta x = 4. As fatias perpendiculares a ela são horizontais, então integre em y.", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "A mesma região, sob y = √x. Em termos de y, ela vai de x = y² a x = 4.", facts: () => [['y', "0 a 2"]] },
  dvDisc: { text: "Um disco horizontal na altura y: seu raio é a distância do eixo x = 4 até a curva x = y².", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "aguardando o fim da rotação"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "A região entre √x e x/2 girada em torno do eixo x: uma tigela com um cone retirado.", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["não π∫(R − r)²", f(M.WX.minusSquared)]] },
  wxRegion: { text: "Entre y = √x (mais distante do eixo) e y = x/2 (mais próxima). Elas se encontram em x = 0 e x = 4.", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "Uma arruela em x: raio externo √x, interno x/2. Área π(R² − r²).", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "aguardando o fim da rotação"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "A mesma região em torno de y = −1 (a reta vermelha). Os dois raios são medidos a partir dessa reta.", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "A mesma região da página anterior; só o eixo mudou.", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "Uma arruela em x: raio externo √x + 1, interno x/2 + 1.", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "aguardando o fim da rotação"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2), então dy/dx = √x e √(1 + (dy/dx)²) = √(1 + x).", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "n cordas entre pontos igualmente espaçados. Cada uma é mais curta que seu arco, então o total também é, e ele cresce em direção a 14/3.", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t, y = (2/3)t^(3/2). Sua velocidade escalar é √(x′² + y′²) = √(1 + t); a distância percorrida até agora é a integral dela.", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
