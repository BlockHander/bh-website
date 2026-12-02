// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (x, y) => `(${[x, y].map(v => (v < 0 ? '−' : '') + Math.abs(v)).join(', ')})`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Gradientes e otimização", sub: "para onde é morro acima e onde fica o topo",
    body: `
      <p class="lede">De pé numa encosta, você pode dar um passo em qualquer direção, e cada direção tem a sua própria inclinação. Um vetor, o <b>gradiente</b>, guarda todas essas inclinações de uma vez.</p>
      <p>A figura está em (1, 1) no morro do Capítulo 3. Conforme a direção azul gira no piso, a tangente vermelha mostra quão íngreme o morro sobe ou desce naquele sentido. A subida é a mais íngreme quando a seta azul se alinha com o gradiente.</p>
      <p>A segunda metade do capítulo usa o gradiente para achar os pontos mais altos e mais baixos de uma superfície. Dentro de uma região, procure onde o gradiente é zero. Numa fronteira ou sob uma restrição, use os <b>multiplicadores de Lagrange</b>.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: "A inclinação em todas as direções",
  },
  {
    kicker: '4.1', title: "Derivadas direcionais", sub: "a inclinação em qualquer direção",
    body: `
      <p class="lede">As derivadas parciais dão a inclinação indo para o leste e indo para o norte. Para um vetor unitário <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩ que aponta para qualquer outro lado, a inclinação é a <b>derivada direcional</b>:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>Em (1, 1), ∇<i>f</i> = ⟨−1/4, −3/4⟩. Voltado para o nordeste, <b>u</b> = ⟨1, 1⟩/√2:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>Voltado para ⟨3, 4⟩/5, obtém-se −3/20 − 3/5 = ${f(M.U34)}. A direção precisa ser um vetor <i>unitário</i>. Caso contrário, a resposta fica multiplicada pelo seu comprimento.</p>
      <p>Como ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ, a inclinação é máxima, |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}, quando <b>u</b> aponta ao longo de ∇<i>f</i>. Ela é a mais negativa voltado para o lado oposto, e é zero em ângulo reto com ∇<i>f</i>, ao longo da curva de nível. O mostrador acompanha a inclinação enquanto a direção dá uma volta completa.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: "D_u f = ∇f · u",
  },
  {
    kicker: '4.2', title: "O gradiente", sub: "subida mais íngreme, atravessando as curvas de nível",
    body: `
      <p class="lede">O <b>gradiente</b> reúne as derivadas parciais num só vetor sobre o piso:</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>Dois fatos decorrem da seção 4.1. ∇<i>f</i> aponta no sentido em que <i>f</i> cresce mais depressa, e seu comprimento é essa taxa máxima. E ∇<i>f</i> é <b>perpendicular à curva de nível</b> que passa pelo ponto, porque ao longo de uma curva de nível a taxa de variação é zero.</p>
      <p>No mapa, as setas vermelhas do gradiente cruzam cada contorno azul em ângulo reto. Elas são mais longas onde os contornos se apertam. A bola preta as segue morro acima a partir de (1.8, −1.6) e faz uma curva em direção ao topo. É o caminho que a água faria ao contrário.</p>
      <p>Em três variáveis, ∇<i>F</i> é perpendicular à <b>superfície de nível</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>, o que o torna um vetor normal ao plano tangente. Para a esfera <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 em (2, 2, 1), ∇<i>F</i> = ⟨4, 4, 2⟩, e o plano tangente é 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9.</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: "O campo gradiente sobre o mapa de contornos",
  },
  {
    kicker: '4.3', title: "Extremos locais e pontos de sela", sub: "o teste da derivada segunda",
    body: `
      <p class="lede">Num máximo ou mínimo local suave, a superfície é horizontal, então as duas derivadas parciais valem 0. Esses pontos, onde ∇<i>f</i> = <b>0</b>, são os <b>pontos críticos</b>. Para</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 e <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 se anulam em <i>x</i> = ±1, <i>y</i> = ±1: quatro pontos críticos. O <b>teste da derivada segunda</b> os classifica usando <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>²:</p>
      ${rows(['point', "<i>D</i>", "<i>f<sub>xx</sub></i>", 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>Se <i>D</i> &gt; 0, o ponto é um máximo (<i>f<sub>xx</sub></i> &lt; 0) ou um mínimo (<i>f<sub>xx</sub></i> &gt; 0). Se <i>D</i> &lt; 0, é um <b>ponto de sela</b>, alto num sentido e baixo em outro. Se <i>D</i> = 0, o teste não diz nada.</p>
      <p>Os pequenos anéis mostram isso. O anel em volta do máximo fica abaixo do seu centro, e o anel em volta do mínimo fica acima. Os anéis em volta das selas sobem e descem duas vezes a cada volta.</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: "Um pico, um poço e duas selas",
  },
  {
    kicker: '4.4', title: "Extremos absolutos", sub: "numa região fechada e limitada",
    body: `
      <p class="lede">Numa região <b>fechada</b> (que inclui a sua borda) e <b>limitada</b>, uma função contínua sempre atinge um máximo absoluto e um mínimo absoluto. Esse é o <b>teorema do valor extremo</b>. Os candidatos são os pontos críticos do interior e os melhores pontos da borda.</p>
      <p>Tome <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i> no disco <i>x</i>² + <i>y</i>² ≤ 4.</p>
      <p><b>No interior</b>: <i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 e <i>h<sub>y</sub></i> = 4<i>y</i> = 0 dão (1, 0), onde <i>h</i> = −1.</p>
      <p><b>Na borda</b>: <i>y</i>² = 4 − <i>x</i>², então <i>h</i> = 8 − <i>x</i>² − 2<i>x</i> para −2 ≤ <i>x</i> ≤ 2. Sua derivada −2<i>x</i> − 2 é 0 em <i>x</i> = −1, onde <i>h</i> = 9. As extremidades do intervalo dão <i>h</i>(2, 0) = 0 e <i>h</i>(−2, 0) = 8.</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [["<i>h</i>", '−1', '9', '0', '8']])}
      <p>O maior valor é 9 em (−1, ±√3), na borda. O menor é −1 em (1, 0), no interior. O ponto que corre pela beirada da figura sobe e desce por todos os valores da borda.</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: "O mais baixo no interior, o mais alto na beirada",
  },
  {
    kicker: '4.5', title: "Multiplicadores de Lagrange", sub: "o melhor ponto sobre uma restrição",
    body: `
      <p class="lede">Para tornar <i>f</i>(<i>x</i>, <i>y</i>) o maior possível permanecendo na curva <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i>, ande ao longo da curva e observe as curvas de nível de <i>f</i> que você atravessa. No melhor ponto você deixa de atravessá-las: a curva de nível apenas <b>toca</b> a restrição. Curvas que se tocam têm normais paralelas, então</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>Maximize <i>f</i> = <i>xy</i> na circunferência <i>x</i>² + <i>y</i>² = 2. Então ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩, ou seja, <i>y</i> = 2λ<i>x</i> e <i>x</i> = 2λ<i>y</i>. Juntas, elas forçam <i>x</i>² = <i>y</i>². Com a restrição, <i>x</i>² = <i>y</i>² = 1:</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [["<i>xy</i>", "máximo 1", "mínimo −1"], ['λ', '1/2', '−1/2']])}
      <p>Na figura, o ∇<i>f</i> vermelho e o ∇<i>g</i> azul percorrem a circunferência. Eles se alinham exatamente onde a circunferência toca as hipérboles vermelhas <i>xy</i> = ±1, que são as curvas de nível de <i>f</i> que ela alcança nos seus extremos.</p>
      <p>λ tem um significado: é a taxa com que o melhor valor varia quando o valor da restrição <i>k</i> varia.</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: "∇f paralelo a ∇g",
  },
];

export const PLATES = {
  dSurf: { text: "O morro do Capítulo 3, e o ponto (1, 1, 2.5) onde estamos.", facts: () => [['f(1, 1)', '2.5'], ["∇f(1, 1)", '⟨−0.25, −0.75⟩']] },
  dU: { text: "Um vetor unitário u no piso, dando uma volta completa. Cada direção tem a sua própria inclinação.", facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: "A tangente ao morro na direção u. Sua inclinação é D_u f = ∇f · u, entre −|∇f| e |∇f|.", facts: s => [["D_u f", f(M.DU(s.dir), 3)], ["a maior possível", f(M.GN, 3)]] },
  dGrad: { text: "∇f(1, 1) = ⟨−1/4, −3/4⟩, desenhado com o dobro do seu comprimento. Voltado para este lado, a inclinação é a mais íngreme, √10/4.", facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `${f(M.UPHILL * 180 / Math.PI, 1)}° a partir de +x`]] },
  gMap: { text: "Curvas de nível do morro nas alturas 0.5 a 2.5, vistas de cima.", facts: () => [['top', '(0, 0)']] },
  gField: { text: "O gradiente em cada ponto da grade, desenhado com 0.6 do seu comprimento. Ele aponta diretamente morro acima, atravessando cada curva de nível em ângulo reto, e só é zero no topo.", facts: () => [["∇f(1, 1)", '⟨−0.25, −0.75⟩'], ["∇f(0, 0)", '⟨0, 0⟩']] },
  gClimb: { text: "Um caminho que sempre segue ∇f. Ele encontra cada curva de nível em ângulo reto e termina no topo, onde ∇f = 0.", facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: "g(x, y) = (x³ − 3x − y³ + 3y)/4, cortada em −1.6 ≤ z ≤ 1.6. Seu gradiente é zero em quatro pontos.", facts: () => [['g_x', "(3x² − 3)/4"], ['g_y', "(3 − 3y²)/4"]] },
  cMax: { text: "Um máximo local: D > 0 e g_xx < 0. Todo ponto vizinho é mais baixo; o anel em volta fica abaixo.", facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: "Um mínimo local: D > 0 e g_xx > 0. O anel em volta fica acima.", facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: "Uma sela: D < 0. Ao longo de x a superfície se curva para cima (g_xx > 0), ao longo de y se curva para baixo (g_yy < 0). O anel sobe e desce duas vezes por volta.", facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: "A outra sela, em (−1, −1): aqui a superfície se curva para baixo ao longo de x e para cima ao longo de y.", facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: "h(x, y) = x² + 2y² − 2x sobre o disco de raio 2, desenhada com um terço da sua altura.", facts: () => [['h_x', "2x − 2"], ['h_y', '4y']] },
  aEdge: { text: "A borda do disco, elevada até a superfície. Nela, h = 8 − x² − 2x, uma função de uma variável.", facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: "O único ponto crítico dentro do disco, e o ponto mais baixo de todos.", facts: () => [['(1, 0)', "h = −1"]] },
  aMax: { text: "Os pontos mais altos, na borda, onde 8 − x² − 2x atinge o pico em x = −1. Nenhum ponto crítico do interior poderia achá-los.", facts: () => [['(−1, ±√3)', "h = 9"]] },
  lSurf: { text: "z = xy, uma sela. Sem restrição, ela não tem máximo algum.", facts: () => [['∇(xy)', "⟨y, x⟩"]] },
  lCon: { text: "A restrição x² + y² = 2 no piso, e elevada até a superfície. A curva elevada sobe duas vezes e desce duas vezes.", facts: s => [["xy aqui", f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: "As hipérboles xy = 1 e xy = −1. Cada uma toca a circunferência em dois pontos, os extremos com restrição.", facts: () => [['max', "1 em (1, 1), (−1, −1)"], ['min', "−1 em (1, −1), (−1, 1)"]] },
  lGrads: { text: "∇f (vermelho, escala 0.75) e ∇g (azul, escala 0.3) num ponto que percorre a circunferência. Onde eles são paralelos, ∇f = λ∇g.", facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
