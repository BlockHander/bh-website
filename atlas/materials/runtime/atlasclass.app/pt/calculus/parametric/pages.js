// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Paramétricas, polares e vetoriais", sub: "curvas traçadas no tempo",
    body: `
      <p class="lede">Até agora uma curva era um gráfico, <i>y</i> como função de <i>x</i>. Neste capítulo um ponto se move, e seu <i>x</i> e seu <i>y</i> são, cada um, uma função do tempo.</p>
      <p>Esta unidade inteira é <b>somente do BC</b>: Unidade 9 do AP Calculus BC.</p>
      <p>A figura ergue cada ponto da trajetória <i>x</i> = <i>t</i>², <i>y</i> = <i>t</i>³ − 3<i>t</i> para fora do papel, de acordo com seu tempo <i>t</i>. A trajetória no papel é a sombra de uma curva no espaço, e a altura que a sombra esquece é a temporização.</p>
      <p>Três linguagens percorrem o capítulo: as <b>equações paramétricas</b> (<i>x</i> e <i>y</i> em função de <i>t</i>), os <b>vetores</b> (posição, velocidade e aceleração como setas) e as <b>coordenadas polares</b> (uma distância <i>r</i> em um ângulo θ). As perguntas são as de sempre (inclinação, concavidade, comprimento, área), feitas nas novas linguagens.</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "Uma trajetória e sua temporização",
  },
  {
    kicker: '9.1', title: "Equações paramétricas", sub: "x e y, cada um governado por t",
    body: `
      <p class="lede">Um par de equações <i>x</i> = <i>f</i>(<i>t</i>), <i>y</i> = <i>g</i>(<i>t</i>) dá um ponto para cada valor do parâmetro <i>t</i>. Conforme <i>t</i> varia, o ponto traça uma curva, em um sentido. Aqui, −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>O ponto começa em (4, −2), sobe até (1, 2), passa pela origem em <i>t</i> = 0, desce até (1, −2) e volta a subir até (4, 2). Ele passa por (3, 0) duas vezes, em <i>t</i> = −√3 e <i>t</i> = √3: uma curva paramétrica pode se cruzar, o que nenhum gráfico de função pode.</p>
      <p><b>Eliminando o parâmetro</b>: <i>y</i> = <i>t</i>(<i>t</i>² − 3), então <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)². Essa equação tem os mesmos pontos, mas perdeu o sentido e a temporização; os cones no papel mantêm o sentido, e a curva erguida mantém a temporização.</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t², y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "A inclinação de uma curva paramétrica", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">Em um intervalo curto <i>dt</i>, o ponto se move <i>dx</i> na horizontal e <i>dy</i> para cima. A inclinação é a razão entre eles, e o <i>dt</i> se cancela:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>Para o laço, <i>dx</i>/<i>dt</i> = 2<i>t</i> e <i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3. Em <i>t</i> = ${M.TS} o ponto é (${M.X(M.TS)}, ${M.Y(M.TS)}), com <i>dx</i>/<i>dt</i> = ${M.DX(M.TS)} e <i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>Reta tangente: <i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)}). As setas azuis são o deslocamento horizontal <i>dx</i>/<i>dt</i> e o vertical <i>dy</i>/<i>dt</i> por unidade de tempo.</p>
      <p><b>Tangente horizontal</b>: <i>dy</i>/<i>dt</i> = 0 com <i>dx</i>/<i>dt</i> ≠ 0, em <i>t</i> = ±${M.TH}, nos pontos (1, −2) e (1, 2). <b>Tangente vertical</b>: <i>dx</i>/<i>dt</i> = 0 com <i>dy</i>/<i>dt</i> ≠ 0, em <i>t</i> = 0, a origem. Em (3, 0) há duas tangentes, com inclinações ±√3 ≈ ±${f(M.slope(M.TC))}, uma para cada passagem.</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "Subida sobre avanço, por unidade de tempo",
  },
  {
    kicker: '9.3', title: "A segunda derivada", sub: "derive a inclinação e depois divida por dx/dt novamente",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² indica com que rapidez a inclinação varia por unidade de <i>x</i>. Derive a inclinação em relação a <i>t</i> e divida mais uma vez por <i>dx</i>/<i>dt</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>Para o laço, ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)}, com derivada em <i>t</i> igual a ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)}; divida por 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p>Em <i>t</i> = ${M.TS} vale 15/32 ≈ ${f(M.d2(M.TS), 3)}, positivo: concavidade para cima. O sinal é o de <i>t</i>: a metade vermelha (<i>t</i> &gt; 0) curva-se para cima, a azul (<i>t</i> &lt; 0) curva-se para baixo.</p>
      <p><b>A armadilha</b>: (<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())} em <i>t</i> = ${M.TS}. Isso não é <i>d</i>²<i>y</i>/<i>dx</i>².</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "Curvando para cima, curvando para baixo",
  },
  {
    kicker: '9.4', title: "Comprimento de arco", sub: "somando a velocidade escalar",
    body: `
      <p class="lede">Em um tempo <i>dt</i> o ponto percorre uma distância ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}. Some tudo:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>Isso conta a curva uma só vez apenas se ela for traçada uma vez quando <i>t</i> vai de <i>a</i> a <i>b</i>. O laço é traçado uma vez para −√3 ≤ <i>t</i> ≤ √3:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>que vale ${f(M.LOOP_L, 3)}. Não há primitiva à vista: como a maioria dos comprimentos de arco do AP, esta é uma integral para a calculadora. As cordas vermelhas mostram de onde vem a fórmula: cada uma mede ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)}, perto de ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)}, e o total delas se aproxima do comprimento por baixo.</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "Cordas se aproximando do comprimento",
  },
  {
    kicker: '9.5', title: "Funções vetoriais", sub: "posição, velocidade, aceleração",
    body: `
      <p class="lede">Escreva o ponto em movimento como um só objeto, o vetor posição <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩. As derivadas são feitas componente a componente:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p>Em <i>t</i> = ${M.TS}: <b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩, <b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩, <b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩. A <b>rapidez</b> é o módulo da velocidade:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>A velocidade é tangente à trajetória e aponta no sentido do movimento da partícula; sua inclinação ${M.DY(M.TS)}/${M.DX(M.TS)} é o <i>dy</i>/<i>dx</i> de 9.2. A aceleração aponta para dentro da curva, para o lado côncavo; a parte dela ao longo de <b>v</b> altera a rapidez.</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r, v e a",
  },
  {
    kicker: '9.6', title: "Integração de funções vetoriais", sub: "da velocidade de volta à posição",
    body: `
      <p class="lede">Uma função vetorial é integrada componente a componente. Para voltar da velocidade à posição, também é preciso um ponto inicial, que faz o papel de +<i>C</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>Um ponto na borda de uma roda que rola tem <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sen <i>t</i>⟩ e parte de <b>r</b>(0) = ⟨0, 0⟩. Onde ele está em <i>t</i> = π?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>Então <b>r</b>(π) = ⟨π, 2⟩ e, para qualquer <i>t</i>, <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sen <i>t</i>, 1 − cos <i>t</i>⟩.</p>
      <p>A figura faz a mesma integral como uma soma: ${M.STEPS} passos curtos <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> colocados um após o outro. Após ${M.STEPS / 2} passos a soma é ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩, contra o valor exato ⟨π, 2⟩; após ${M.STEPS} ela chega a ⟨2π, 0⟩. Outro ponto de partida deslocaria toda a trajetória: a integral dá apenas o deslocamento.</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "Velocidade, somada",
  },
  {
    kicker: '9.7', title: "Movimento no plano", sub: "velocidade escalar, distância percorrida e deslocamento",
    body: `
      <p class="lede">O ponto da borda de 9.6 é uma partícula em movimento: uma roda de raio 1 rola para a direita a um radiano por segundo, e o ponto traça uma ciclóide.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>A rapidez é 0 em <i>t</i> = 0 e 2π, quando o ponto toca o chão: ele para por um instante e depois sobe na vertical. Atinge o máximo de ${f(M.cspeed(M.CTM), 0)} no topo, <i>t</i> = π, o dobro da rapidez do centro da roda. Ele sobe enquanto <i>dy</i>/<i>dt</i> = sen <i>t</i> &gt; 0 e nunca vai para a esquerda: <i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0.</p>
      ${rows(["um arco, 0 ≤ <i>t</i> ≤ 2π", "integral de", 'value'], [["distância percorrida", "rapidez |<b>v</b>|", `∫ 2 sen(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "velocidade <b>v</b>", `⟨2π, 0⟩, módulo ${f(M.CT1, 3)}`]])}
      <p>A distância integra a rapidez; o deslocamento integra a velocidade. A aceleração <b>a</b> = ⟨sen <i>t</i>, cos <i>t</i>⟩ tem módulo 1 em todo instante e aponta do ponto da borda para o centro da roda.</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "Um ponto na borda de uma roda que rola",
  },
  {
    kicker: '9.8', title: "Coordenadas polares", sub: "uma distância em um ângulo",
    body: `
      <p class="lede">Um ponto pode ser descrito pela distância <i>r</i> até o polo (a origem) e pelo ângulo θ que sua semirreta faz com o eixo <i>x</i> positivo.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>Uma curva polar dá <i>r</i> como função de θ. A cardioide <i>r</i> = 2 + 2 cos θ:</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>Leia a curva no gráfico de <i>r</i> contra θ abaixo dela: cada altura ali é o comprimento da semirreta azul acima. Quando θ vai de 0 a π, <i>r</i> cai de 4 a 0 e o ponto desliza até o polo; de π a 2π ele volta a crescer até 4, traçando a metade inferior.</p>
      <p>Um <i>r</i> negativo significa andar para trás ao longo da semirreta, até o quadrante oposto: (−2, π/3) é o ponto (−1, −√3). Esta cardioide nunca tem isso.</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "Inclinações de curvas polares", sub: "θ é o parâmetro",
    body: `
      <p class="lede">Uma curva polar é uma curva paramétrica em θ: <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sen θ. Assim, <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ), cada uma pela regra do produto:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>Em θ = π/2 na cardioide, <i>r</i> = ${f(M.R(M.THS), 0)} e <i>dr</i>/<i>d</i>θ = −2 sen θ = ${f(M.DR(M.THS), 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ não é a inclinação.</b> Seu sinal diz se o ponto está se afastando do polo (<i>dr</i>/<i>d</i>θ &gt; 0) ou se aproximando dele (&lt; 0): a seta azul sobre a semirreta. Em θ = π/2 ele se aproxima a 2 unidades por radiano.</p>
      <p>Uma tangente horizontal exige <i>dy</i>/<i>d</i>θ = 0. Em θ = π/3, <i>r</i> = 3 e <i>dr</i>/<i>d</i>θ = −√3, então <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0: o topo da cardioide, (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}).</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "Tangente, raio e dr/dθ",
  },
  {
    kicker: '9.10', title: "Área em coordenadas polares", sub: "setores, não retângulos",
    body: `
      <p class="lede">A área polar é cortada em fatias finas a partir do polo. Uma fatia de raio <i>r</i> e ângulo Δθ é um setor circular, de área ½<i>r</i>²Δθ. Some todas:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>A região da cardioide no primeiro quadrante, 0 ≤ θ ≤ π/2, usando (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>A cardioide inteira, de 0 a 2π, tem área 6π ≈ ${f(M.AFULL)}. Os limites são ângulos e devem varrer a região exatamente uma vez: a circunferência <i>r</i> = 3 cos θ é traçada uma vez por 0 ≤ θ ≤ π, então de 0 a 2π ela seria contada duas vezes.</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "Setores preenchendo o quadrante",
  },
  {
    kicker: '9.11', title: "Área entre curvas polares", sub: "externa ao quadrado menos interna ao quadrado",
    body: `
      <p class="lede">Entre duas curvas polares, cada fatia é um setor da curva externa com um setor da curva interna retirado:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>Considere a região dentro da cardioide <i>R</i> = 2 + 2 cos θ e fora da circunferência <i>r</i> = 3. Elas se encontram onde 2 + 2 cos θ = 3, ou seja, cos θ = ½ e θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>Eleve ao quadrado primeiro e subtraia depois. ½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ dá ${f(WRONG_SQ, 3)}, pequeno demais: a área de uma fatia cresce com o quadrado do raio. Sempre: faça um esboço, ache onde as curvas se encontram, decida qual é a externa, integre.</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "Dentro de uma, fora da outra",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "A trajetória no papel: todo ponto (t², t³ − 3t) para −2 ≤ t ≤ 2. Os cones mostram o sentido do movimento, que uma equação cartesiana não mostra.", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["Forma cartesiana", "y² = x(x − 3)²"]] },
  lifted: { text: "Cada ponto levantado do papel a uma altura proporcional a t. Visto de cima, esta curva no espaço é a trajetória; visto de lado, a altura é o relógio. A cortina liga as duas.", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)} (0.75 por unidade de t)`]] },
  particle: { text: "O ponto em movimento, no papel e na curva elevada. Ele passa por (3, 0) duas vezes, em t = ±√3, a alturas diferentes: o mesmo lugar em dois instantes diferentes.", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "O laço de novo. A inclinação em um ponto vem da rapidez com que x e y variam no tempo, não de uma fórmula y = f(x), que esta curva não tem.", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "A reta tangente no ponto em movimento. Sua inclinação é (dy/dt)/(dx/dt); ela fica horizontal onde dy/dt = 0 e vertical onde dx/dt = 0.", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "indefinida (vertical)" : f(M.slope(s.slope))]] },
  sRates: { text: "O avanço dx/dt e a subida dy/dt, ambos por unidade de tempo, desenhados em escala. A razão entre eles é a inclinação; a unidade de tempo se cancela.", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "Tangentes horizontais em (1, 2) e (1, −2), onde dy/dt = 0 (t = ∓1) e dx/dt ≠ 0. Uma tangente vertical na origem, onde dx/dt = 0 (t = 0) e dy/dt = −3 ≠ 0.", facts: () => [["t = −1", "dy/dt = 0, dx/dt = −2"], ["t = 1", "dy/dt = 0, dx/dt = 2"], ["t = 0", "dx/dt = 0, dy/dt = −3"]] },
  // concave
  cUp: { text: "A metade traçada para 0 < t ≤ 2. Aqui d²y/dx² = 3(t² + 1)/(4t³) > 0: a curva se dobra para cima, ficando acima de suas retas tangentes.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(ponto na outra metade)"]] },
  cDown: { text: "A metade traçada para −2 ≤ t < 0, a imagem espelhada da metade vermelha no eixo x. Aqui t³ < 0, então d²y/dx² < 0: concavidade para baixo.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(ponto na outra metade)"]] },
  cTangent: { text: "A tangente gira conforme o ponto se move. d²y/dx² mede com que rapidez sua inclinação varia por unidade de x: a taxa da inclinação em t, dividida por dx/dt.", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "O laço de t = −√3 a t = √3: começa e termina em (3, 0) e é traçado exatamente uma vez no intervalo. Seu comprimento é uma integral da rapidez para a calculadora.", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "Cordas retas entre pontos igualmente espaçados em t. Cada uma mede √(Δx² + Δy²); uma reta é o caminho mais curto, então o total fica sempre um pouco abaixo do comprimento e se aproxima dele conforme as cordas encurtam.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["faltam", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "A partícula se movendo ao longo de r(t) = ⟨t², t³ − 3t⟩ para −2 ≤ t ≤ 2.", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "O vetor posição, da origem até a partícula. Suas componentes são x(t) e y(t).", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["distância à origem", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "A velocidade r′(t), desenhada a partir da partícula. Sempre tangente à trajetória; seu módulo é a rapidez.", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["velocidade escalar |v|", f(M.speed(s.vec))], ["inclinação de v", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "A aceleração v′(t). Ela aponta para dentro da curva da trajetória. Onde tem uma parte ao longo de v (a · v > 0), a partícula acelera; contra v, desacelera.", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["a velocidade escalar é", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "momentaneamente constante"]]; } },
  // integ
  iPath: { text: "A posição exata r(t) = ⟨t − sen t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt, com r(0) = ⟨0, 0⟩.", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `Cada seta é v(tₖ)·Δt: a velocidade no meio de um pequeno intervalo de tempo multiplicada pelo intervalo. Dispostas uma após a outra, somam o deslocamento, uma soma de Riemann para cada componente ao mesmo tempo.`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["passos dados", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["r(t) exata", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "O ponto inicial r(0) é a condição inicial: a integral de v dá apenas a variação da posição. Os círculos vazios marcam r(π) = ⟨π, 2⟩ e r(2π) = ⟨2π, 0⟩.", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "Uma roda de raio 1 rolando sem deslizar: seu centro se move para a direita a 1 unidade por segundo enquanto ela gira 1 radiano por segundo. O centro está em (t, 1).", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "A cicloide traçada até agora. Um arco, 0 ≤ t ≤ 2π, tem comprimento 8, enquanto suas extremidades estão separadas por apenas 2π ≈ 6.283.", facts: s => [["distância percorrida até agora", f(M.cdist(s.wheel), 3)], ["deslocamento até agora", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "O ponto da borda. Onde toca o chão, sua velocidade é zero: a parte de baixo de uma roda que rola está momentaneamente em repouso.", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "A velocidade ⟨1 − cos t, sin t⟩. Seu módulo, 2|sin(t/2)|, é 0 no chão e 2 no topo.", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "para cima e para a direita" : M.CVY(s.wheel) < -1e-3 ? "para baixo e para a direita" : M.cspeed(s.wheel) > 1e-3 ? "à direita, na horizontal" : "em repouso"]] },
  wAcc: { text: "A aceleração ⟨sin t, cos t⟩: sempre de módulo 1, sempre apontando para o centro da roda. Desenhada em três quartos da escala da velocidade.", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "A cardioide r = 2 + 2 cos θ, sendo traçada enquanto θ vai de 0 a 2π. Ela toca o polo uma vez, em θ = π, onde r = 0.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "O raio com ângulo θ a partir do eixo x positivo, com o ponto à distância r sobre ele: x = r cos θ, y = r sin θ.", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "A mesma função r = 2 + 2 cos θ em eixos comuns: θ na horizontal, r na vertical. Cada altura é o comprimento do raio na figura polar.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "A cardioide, com x = (2 + 2 cos θ) cos θ e y = (2 + 2 cos θ) sin θ: uma curva paramétrica em θ.", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "A tangente no ponto em movimento, com inclinação (dy/dθ)/(dx/dθ). No polo (θ = π) ambas são 0: a cúspide não tem inclinação da tangente por essa fórmula.", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "O raio até o ponto, e dr/dθ como uma seta sobre ele: para fora quando r cresce, para dentro quando r diminui. Ela não diz nada sobre o sentido da tangente.", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["então o ponto está", M.DR(s.pslope) > 1e-6 ? "afastando-se do polo" : M.DR(s.pslope) < -1e-6 ? "aproximando-se do polo" : "momentaneamente a uma distância constante"]] },
  qSpecial: { text: "θ = π/3: r = 3, dy/dθ = 0, tangente horizontal no topo. θ = π/2: r = 2, inclinação (−2)/(−2) = 1.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}), inclinação 0`], ["θ = π/2", "(0, 2), inclinação 1"]] },
  // parea
  rCurve: { text: "A cardioide inteira: ½∫₀^2π (2 + 2 cos θ)² dθ = 6π.", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "A região varrida pelos raios de θ = 0 a θ = π/2, até a cardioide.", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "Cada fatia é um setor circular cujo raio é r no ângulo médio da fatia: área ½r²Δθ. A soma das fatias é uma soma de Riemann para ½∫r² dθ.", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "A cardioide é a curva externa para −π/3 < θ < π/3, onde 2 + 2 cos θ > 3.", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "A circunferência r = 3, a fronteira interna da região.", facts: () => [['r', '3']] },
  bMeet: { text: "Iguale as duas: 2 + 2 cos θ = 3, cos θ = ½, θ = ±π/3. Esses são os limites da integral.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "Varrida pelo raio a partir de θ = −π/3: cada fatia fina é ½(R² − r²)Δθ, o setor externo menos o interno.", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["área até agora", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
