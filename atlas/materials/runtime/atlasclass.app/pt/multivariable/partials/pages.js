// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 4) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Derivadas parciais", sub: "inclinações em mais de uma direção",
    body: `
      <p class="lede">A temperatura numa sala depende de onde você está. A altura de um morro depende de quão ao leste e quão ao norte você está. A maioria das grandezas depende de mais de uma coisa.</p>
      <p>Uma função de duas variáveis, <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>), tem como gráfico uma <b>superfície</b>. Na figura, um ponto percorre o piso e sua altura acima do piso é <i>f</i>(<i>x</i>, <i>y</i>).</p>
      <p>As ideias do cálculo de uma variável passam para cá uma de cada vez. Primeiro os limites, depois a inclinação em cada direção (as <b>derivadas parciais</b>), o <b>plano tangente</b> que substitui a reta tangente e a <b>regra da cadeia</b> para um caminho sobre a superfície.</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "Um morro: a altura como função do lugar",
  },
  {
    kicker: '3.1', title: "Funções de duas variáveis", sub: "uma altura para cada ponto do piso",
    body: `
      <p class="lede">Uma função de duas variáveis dá um número para cada ponto (<i>x</i>, <i>y</i>) do seu <b>domínio</b>. O morro da figura é</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>No ponto (1, 1), vale 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}. O topo do morro está na origem, onde <i>f</i> = 3, e longe da origem os termos quadráticos negativos vencem, então o morro desce em todas as direções.</p>
      <p>Algumas funções limitam o domínio por conta própria. <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) exige <i>x</i>² + <i>y</i>² ≤ 9, um disco de raio 3, e seu gráfico é a metade superior de uma esfera.</p>
      <p>Uma função de três variáveis, como a temperatura <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) em cada ponto de uma sala, precisaria de quatro dimensões para ser traçada. Ela é visualizada, em vez disso, por suas <b>superfícies de nível</b>, as superfícies onde <i>T</i> assume um valor fixo.</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "Curvas de nível", sub: "um mapa do morro",
    body: `
      <p class="lede">Um plano horizontal <i>z</i> = <i>c</i> corta a superfície ao longo de uma curva. Projetada no piso, essa curva é a <b>curva de nível</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>. Desenhadas juntas para valores de <i>c</i> igualmente espaçados, as curvas de nível formam um <b>mapa de contornos</b>, como as linhas de um mapa de trilha.</p>
      <p>Para o morro, cada curva de nível é uma elipse, inclinada pelo termo em <i>xy</i>:</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>A figura faz o plano <i>z</i> = <i>c</i> subir o morro. As elipses encolhem à medida que <i>c</i> aumenta e se fecham sobre o topo em <i>c</i> = 3. Acima dessa altura não há nenhuma curva de nível.</p>
      <p>O mapa também mostra a inclinação. Onde as curvas de nível de passos iguais se apertam, a superfície é íngreme. Onde se afastam, ela é quase plana. Aqui elas se apertam ao longo da direção <i>y</i>, porque o termo <i>y</i>²/2 cresce mais depressa que o termo <i>x</i>²/4.</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "Curvas de nível, no morro e no piso",
  },
  {
    kicker: '3.3', title: "Limites e continuidade", sub: "aproximando-se de todas as direções",
    body: `
      <p class="lede">Em uma variável, <i>x</i> só pode se aproximar de <i>a</i> por dois lados. No plano, (<i>x</i>, <i>y</i>) pode se aproximar de (<i>a</i>, <i>b</i>) por infinitos caminhos, e um limite precisa dar o mesmo valor em todos eles.</p>
      <p>Tome <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²) perto da origem. No eixo <i>x</i> (<i>y</i> = 0), vale 0. Na reta <i>y</i> = <i>x</i>, vale 2<i>x</i>²/2<i>x</i>² = 1. Dois caminhos dão duas respostas, então</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>Na forma polar, <i>g</i> = sen 2θ. Ela depende apenas do ângulo, então ao longo de cada semirreta mantém a mesma altura até o fim. Os pontos vermelhos avançam ao longo de seis semirretas e nunca se encontram.</p>
      <p>Para mostrar que um limite <i>existe</i>, use o confronto. Para <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²), a fração <i>x</i>²/(<i>x</i>² + <i>y</i>²) está entre 0 e 1, então |<i>h</i>| ≤ |<i>y</i>| → 0, e o limite é 0.</p>
      <p><i>f</i> é <b>contínua</b> em (<i>a</i>, <i>b</i>) quando seu limite ali é igual a <i>f</i>(<i>a</i>, <i>b</i>). Os polinômios são contínuos em toda parte, e as funções racionais, onde o denominador não é 0.</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sen 2θ: uma altura diferente em cada semirreta",
  },
  {
    kicker: '3.4', title: "Derivadas parciais", sub: "mantenha uma variável fixa",
    body: `
      <p class="lede">Congele <i>y</i> e <i>f</i> passa a ser função só de <i>x</i>. Sua inclinação é a <b>derivada parcial</b> ∂<i>f</i>/∂<i>x</i>, a inclinação da superfície na direção <i>x</i>. Congelar <i>x</i> dá ∂<i>f</i>/∂<i>y</i> do mesmo modo.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>Na figura, o plano <i>y</i> = 1 corta o morro ao longo da curva vermelha <i>z</i> = <i>f</i>(<i>x</i>, 1). Em (1, 1), sua inclinação é <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}. A curva preta é a fatia <i>x</i> = 1, com inclinação <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}. O morro desce três vezes mais depressa indo para o norte (+<i>y</i>) do que indo para o leste (+<i>x</i>).</p>
      <p>Derivar de novo dá as <b>derivadas parciais de segunda ordem</b>: <i>f<sub>xx</sub></i> = −1/2, <i>f<sub>yy</sub></i> = −1, e as mistas <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4. Pelo <b>teorema de Clairaut</b>, a ordem de derivação nunca importa quando as derivadas parciais mistas são contínuas.</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "A fatia y = 1 e sua inclinação",
  },
  {
    kicker: '3.5', title: "Planos tangentes e aproximação linear", sub: "a superfície, vista de perto",
    body: `
      <p class="lede">Dê um zoom numa superfície suave e ela parece plana. A coisa plana que ela lembra é o <b>plano tangente</b>, que contém as duas tangentes das fatias da seção 3.4:</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>Em (1, 1, 2.5): <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1). Como função, é a <b>linearização</b> <i>L</i>(<i>x</i>, <i>y</i>), a melhor estimativa linear de <i>f</i> perto do ponto:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>O segmento azul na figura é a diferença entre o plano e o morro. Ela diminui como o <i>quadrado</i> da distância ao ponto, então some muito mais depressa que a própria distância. É isso que significa <b>diferenciável</b>.</p>
      <p>A mesma ideia em diferenciais: <i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} estima a variação verdadeira Δ<i>z</i> = ${g(M.FA - M.Z0)}.</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "O plano tangente em (1, 1)",
  },
  {
    kicker: '3.6', title: "A regra da cadeia", sub: "uma taxa ao longo de um caminho",
    body: `
      <p class="lede">Caminhe por um caminho (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) no piso e sua altura no morro é <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)). Cada direção contribui com a sua inclinação vezes a rapidez com que você se move nela:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>O caminhante percorre o círculo <i>x</i> = 1.5 cos <i>t</i>, <i>y</i> = 1.5 sen <i>t</i>. Em <i>t</i> = π/2, ele está em (0, 1.5), onde <i>f<sub>x</sub></i> = 0.375 e <i>f<sub>y</sub></i> = −1.5, movendo-se com <i>dx</i>/<i>dt</i> = −1.5 e <i>dy</i>/<i>dt</i> = 0:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>Ali o caminhante está descendo. Com mais variáveis há mais termos, um para cada caminho de <i>z</i> até <i>t</i>.</p>
      <p>A regra da cadeia também dá a <b>derivação implícita</b>. Se <i>F</i>(<i>x</i>, <i>y</i>) = 0 define <i>y</i> como função de <i>x</i>, então <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0, logo <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "Uma caminhada em volta do morro",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "O gráfico de f: todo ponto (x, y, f(x, y)) para −2 ≤ x, y ≤ 2. As linhas da grade sobre ele são fatias x = constante e y = constante.", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "Uma entrada (x, y) no piso e a saída f(x, y) como uma altura. Conforme a entrada vagueia, o ponto vermelho percorre a superfície.", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "O morro, desenhado esmaecido para que as curvas de nível apareçam através dele.", facts: () => [['top', "z = 3 em (0, 0)"]] },
  lCurves: { text: "As curvas ao longo das quais o morro está nas alturas 0.5, 1, 1.5, 2 e 2.5. Cada uma é uma elipse inclinada.", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "As mesmas curvas no piso: o mapa de contornos. Com passos iguais de altura, onde as curvas se apertam, o morro é íngreme.", facts: () => [["espaçamento em altura", '0.5']] },
  lPlane: { text: "O plano z = c subindo e descendo. Ele encontra o morro ao longo da curva de nível f(x, y) = c, e deixa de encontrá-lo por completo quando c > 3.", facts: s => [['c', f(s.level)], ["encontra o morro", s.level < 3 ? "ao longo de uma elipse" : "só no topo"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sen 2θ. Ao longo de cada semirreta a partir da origem ela é constante, então a superfície é uma rampa torcida, e todas as alturas de −1 a 1 se apertam na origem.", facts: () => [["em y = x", '1'], ["em y = −x", '−1'], ["nos eixos", '0']] },
  mRays: { text: "Seis pontos correndo em direção à origem ao longo de semirretas em θ = 0, π/8, π/4, 3π/8, π/2 e 3π/4. Cada um mantém sua própria altura, sen 2θ, até o fim.", facts: s => [["distância à origem", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "Toda altura entre −1 e 1 é um limite ao longo de algum caminho, então nenhum valor único na origem poderia tornar g contínua ali.", facts: () => [['limit', "não existe"]] },
  pSurf: { text: "O morro. Sua inclinação depende da direção para a qual você olha, então ele não tem uma única “derivada”: tem uma derivada parcial para cada variável.", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "O plano y = 1 corta o morro ao longo de z = f(x, 1) = 2.5 − x²/4 + x/4. A tangente a essa curva tem inclinação ∂f/∂x em cada ponto.", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "O plano x = 1 corta o morro ao longo de z = f(1, y). Em y = 1, sua tangente tem inclinação ∂f/∂y = −3/4.", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "O morro, afastando-se do plano tangente em todos os lados: é côncavo para baixo.", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "O plano tangente em (1, 1, 2.5). Ele contém as retas tangentes das duas fatias, então suas inclinações são f_x e f_y.", facts: () => [["inclinação em x", '−1/4'], ["inclinação em y", '−3/4']] },
  tGap: { text: "A diferença vertical entre o plano e o morro acima de um ponto que circula (1, 1). Reduza a distância à metade e a diferença cai para cerca de um quarto.", facts: s => { const [x, y] = s.tplane; return [["distância até (1, 1)", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "O morro, esmaecido, com o caminho do caminhante sobre ele.", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "O caminho no piso: um círculo de raio 1.5, uma volta completa quando t vai de 0 a 2π.", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "O mesmo caminho elevado até o morro. Ele sobe e desce porque o morro não é redondo: é mais baixo onde o caminho cruza a direção y, mais íngreme.", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "A velocidade do caminhante, desenhada com 0.7 do seu comprimento. Sua subida dz/dt vem da regra da cadeia: f_x dx/dt + f_y dy/dt.", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
