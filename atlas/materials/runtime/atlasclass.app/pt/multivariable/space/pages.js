// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Vetores e espaço", sub: "três números para cada ponto",
    body: `
      <p class="lede">O cálculo de uma variável vive numa reta e no plano. O cálculo multivariável passa para o espaço, onde um ponto precisa de três números e uma direção precisa de um vetor.</p>
      <p>Este capítulo constrói a linguagem em que o resto do livro é escrito: coordenadas em três dimensões, vetores e as duas maneiras de multiplicá-los, e os objetos mais simples do espaço, retas e planos, e as superfícies quádricas curvas.</p>
      <p>A figura vai da origem até o ponto (3, 2, 4), um eixo de cada vez, e depois toma o caminho reto até lá. Seu comprimento, √29, vem de usar o teorema de Pitágoras duas vezes.</p>
      <p>Tudo o que vem depois se apoia nessas ferramentas. Planos tangentes precisam de vetores normais (Capítulo 3), gradientes são vetores (Capítulo 4) e o fluxo precisa do produto vetorial (Capítulo 7).</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "Três passos, ou um",
  },
  {
    kicker: '1.1', title: "Coordenadas tridimensionais", sub: "x, y, z e a distância entre pontos",
    body: `
      <p class="lede">Três eixos mutuamente perpendiculares se encontram na origem <i>O</i>. Aponte os dedos da mão direita ao longo do eixo <i>x</i> positivo e curve-os em direção ao eixo <i>y</i> positivo: o polegar aponta ao longo do eixo <i>z</i> positivo. Esse é um sistema <b>destro</b> (regra da mão direita), o que todo livro usa.</p>
      <p>O ponto <i>P</i>(3, 2, 4) é um vértice de uma caixa de 3 por 2 por 4 cujo vértice oposto é <i>O</i>. Sua distância até <i>O</i> é a diagonal maior da caixa. A diagonal do piso é √(3² + 2²), e ela é um cateto de um triângulo retângulo cujo outro cateto é a altura 4:</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>Entre dois pontos quaisquer, a mesma ideia dá a <b>fórmula da distância</b>:</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>De (1, −1, 1) a (3, 2, 4), as diferenças são 2, 3 e 3, então <i>d</i> = √22 ≈ ${f(M.D12, 3)}.</p>
      <p>Os pontos a uma distância fixa <i>r</i> de um centro (<i>a</i>, <i>b</i>, <i>c</i>) formam uma <b>esfera</b>: (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>². No espaço, a equação <i>z</i> = 4 não é uma reta, mas um plano inteiro, paralelo ao piso.</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "O ponto (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "Vetores", sub: "um comprimento e uma direção",
    body: `
      <p class="lede">Um <b>vetor</b> tem comprimento e direção, mas não tem lugar fixo. Suas componentes dizem quanto ele avança ao longo de cada eixo: <b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>, em que <b>i</b>, <b>j</b>, <b>k</b> são os vetores unitários ao longo dos eixos.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p>A <b>soma</b> é feita componente a componente, e desenhada ponta com cauda: deslize <b>v</b> para que comece onde <b>u</b> termina, e a soma vai do início de <b>u</b> até o fim de <b>v</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>A soma é a diagonal do paralelogramo gerado pelos dois vetores, e <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>.</p>
      <p>A <b>multiplicação por escalar</b> multiplica toda componente: 2<b>u</b> = ⟨4, 2, 4⟩ é duas vezes mais longo, e −<b>u</b> aponta para o outro lado. Dividir um vetor pelo seu comprimento dá o <b>vetor unitário</b> na sua direção:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v, ponta com cauda",
  },
  {
    kicker: '1.3', title: "O produto escalar", sub: "quanto dois vetores concordam",
    body: `
      <p class="lede">O <b>produto escalar</b> multiplica as componentes correspondentes e soma. O resultado é um número, não um vetor:</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>Ele também mede o ângulo θ entre os vetores, pela lei dos cossenos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>O sinal conta a história. Positivo significa que o ângulo é agudo, zero significa que os vetores são <b>perpendiculares</b> (ortogonais), e negativo significa que ele é obtuso. Na figura, <b>v</b> gira mantendo seu comprimento, e o mostrador exibe <b>u</b> · <b>v</b> acompanhando |<b>u</b>||<b>v</b>| cos θ.</p>
      <p>A <b>projeção</b> de <b>v</b> sobre <b>u</b> é a sombra que <b>v</b> lança sobre a reta de <b>u</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>O trabalho realizado por uma força <b>F</b> sobre um deslocamento <b>D</b> é <b>F</b> · <b>D</b>: só conta a parte da força ao longo do movimento.</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "A sombra de v sobre u",
  },
  {
    kicker: '1.4', title: "O produto vetorial", sub: "um vetor perpendicular a ambos",
    body: `
      <p class="lede">O <b>produto vetorial</b> de dois vetores no espaço é um terceiro vetor, perpendicular a ambos. É mais fácil calculá-lo como um determinante:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>Confira que ele é perpendicular a ambos: ⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0, e ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0.</p>
      <p>Seu <b>comprimento é a área</b> do paralelogramo gerado por <b>u</b> e <b>v</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>Sua direção segue a <b>regra da mão direita</b>: curve os dedos de <b>u</b> em direção a <b>v</b> e o polegar aponta ao longo de <b>u</b> × <b>v</b>. Trocar a ordem o inverte, então <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>). Vetores paralelos não geram área, então seu produto vetorial é <b>0</b>. Enquanto <b>v</b> gira na figura, a seta é a mais longa quando o ângulo é 90°.</p>
      <p>Com um terceiro vetor <b>w</b>, o <b>produto misto</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| é o volume da caixa inclinada gerada pelos três.</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "u × v, apoiado sobre o seu paralelogramo",
  },
  {
    kicker: '1.5', title: "Retas no espaço", sub: "um ponto e uma direção",
    body: `
      <p class="lede">Uma reta no espaço é determinada por um ponto dela, <b>r</b><sub>0</sub>, e um vetor diretor <b>d</b>. Todo ponto da reta é <b>r</b><sub>0</sub> mais algum múltiplo de <b>d</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>Escritas coordenada por coordenada, essas são as <b>equações paramétricas</b> <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 3 − <i>t</i>. Isolando <i>t</i> em cada uma, obtêm-se as <b>equações simétricas</b>:</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>No plano, duas retas ou se cruzam ou são paralelas. No espaço há uma terceira opção. A reta azul ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ não é paralela à primeira, pois sua direção não é múltipla de ⟨2, 1, −1⟩, e mesmo assim as duas nunca se encontram. Elas são <b>reversas</b>.</p>
      <p>A menor distância entre elas segue <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩, que é perpendicular às duas retas. Projete sobre ele o vetor entre seus pontos de base: |⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}.</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "Planos", sub: "um ponto e uma normal",
    body: `
      <p class="lede">Um plano é determinado por um ponto <b>r</b><sub>0</sub> dele e um <b>vetor normal</b> <b>n</b> perpendicular a ele. Um ponto <b>r</b> está no plano exatamente quando a seta de <b>r</b><sub>0</sub> até <b>r</b> é perpendicular a <b>n</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>Com <b>n</b> = ⟨1, 2, 2⟩ e <b>r</b><sub>0</sub> = (1, 1, 1): 1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0, ou</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p>Os coeficientes de <i>x</i>, <i>y</i>, <i>z</i> formam a normal, então uma normal pode ser lida diretamente na equação de qualquer plano. A distância de um ponto (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) ao plano <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> é dada abaixo; da origem, ela é |0 − 5|/√9 = 5/3.</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>Para achar onde uma reta cruza o plano, substitua-a na equação. Para a reta da seção 1.5: (1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 dá 7 + 2<i>t</i> = 5, então <i>t</i> = ${M.TMEET} e o ponto é (${M.MEET.join(', ').replace(/-/g, '−')}).</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 e sua normal",
  },
  {
    kicker: '1.7', title: "Superfícies quádricas", sub: "equações de segundo grau, vistas pelos seus traços",
    body: `
      <p class="lede">Uma equação de primeiro grau em <i>x</i>, <i>y</i>, <i>z</i> é um plano. Uma de segundo grau é uma <b>superfície quádrica</b>. Seis formas cobrem quase todos os casos, e cada uma é reconhecida pelos seus <b>traços</b>, as curvas onde ela encontra os planos <i>x</i> = <i>k</i>, <i>y</i> = <i>k</i> ou <i>z</i> = <i>k</i>.</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "todos elipses"],
        ["paraboloide elíptico", "<i>z</i> = <i>x</i>² + <i>y</i>²", "círculos na horizontal, parábolas na vertical"],
        ["paraboloide hiperbólico", "<i>z</i> = <i>x</i>² − <i>y</i>²", "hipérboles na horizontal, parábolas na vertical"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "círculos na horizontal; duas retas que se cruzam passando pelo eixo"],
        ["hiperboloide de uma folha", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "círculos na horizontal, hipérboles na vertical"],
        ["hiperboloide de duas folhas", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "círculos para |<i>z</i>| &gt; 1, nenhum entre eles"]])}
      <p>A <b>sela</b> <i>z</i> = <i>x</i>² − <i>y</i>² sobe ao longo do eixo <i>x</i> e desce ao longo do eixo <i>y</i>, então a origem é um mínimo num sentido e um máximo no outro. O Capítulo 4 chamará esse ponto de ponto de sela.</p>
      <p>A figura transforma uma superfície na seguinte. Conte os sinais de menos. Sem nenhum, a superfície é fechada (elipsoide). Com um, é um hiperboloide de uma folha. Com dois, é um hiperboloide de duas folhas. Quando uma variável aparece só na primeira potência, a superfície é um paraboloide.</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "Cinco superfícies quádricas, uma após a outra",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "A caixa com um vértice na origem e o vértice oposto em P. Suas arestas seguem os eixos e medem 3, 2 e 4.", facts: () => [['edges', '3, 2, 4'], ["diagonal do piso", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "Os três passos que as coordenadas descrevem: 3 ao longo de x, 2 ao longo de y, 4 para cima ao longo de z. A ordem não importa; todo caminho termina no mesmo vértice.", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "O caminho reto de O até P, a diagonal maior da caixa. O teorema de Pitágoras usado duas vezes dá o seu comprimento.", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "O ponto P(3, 2, 4). De qualquer ponto, a descida até o piso e depois a caminhada até cada eixo mostram as suas coordenadas.", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["distância até O", f(M.DIST0, 3)]] },
  u: { text: "O vetor u = ⟨2, 1, 2⟩, desenhado a partir da origem. A mesma seta desenhada em qualquer outro lugar é o mesmo vetor.", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "O vetor v = ⟨1, 3, 0⟩. Ele fica deitado, pois sua componente z é 0. Uma cópia desliza até a ponta de u para somá-los.", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v, do início de u até o fim de v deslocado: a diagonal do paralelogramo gerado pelos dois vetores.", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "O vetor unitário û = u/|u|: a direção de u, com comprimento 1.", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "O vetor fixo u = ⟨2, 1, 2⟩ e a reta inteira que passa por ele, sobre a qual cai a sombra de v.", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v mantém seu comprimento √10 enquanto seu ângulo com u muda. Seu produto escalar com u é |u||v| cos θ.", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "A projeção de v sobre u: o pé da perpendicular baixada da ponta de v até a reta de u. Ela aponta no sentido de u quando θ < 90° e no sentido contrário a u quando θ > 90°.", facts: s => [["componente escalar", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩, um lado do paralelogramo.", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v, o outro lado, oscilando em direção a u e se afastando. Seu comprimento continua √10.", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "O paralelogramo gerado por u e v. Sua área é base vezes altura: |u| · |v| sen θ.", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "u × v, perpendicular ao paralelogramo, desenhado com 0.4 do seu comprimento. A regra da mão direita fixa para onde ele aponta.", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "A reta r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩, desenhada para −2.6 ≤ t ≤ 1.6. Ela segue para sempre nos dois sentidos.", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "O ponto base r₀ = ⟨1, 0, 3⟩, onde t = 0. Qualquer outro ponto da reta serviria como ponto base.", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "t vezes o vetor diretor, somado a r₀. Conforme t varia, a ponta percorre a reta inteira.", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "Uma segunda reta, ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩. Não é paralela à primeira e nunca a encontra: retas reversas só existem em três ou mais dimensões.", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["menor distância", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "O plano x + 2y + 2z = 5. Seus interceptos são x = 5, y = 5/2 e z = 5/2.", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "O vetor normal n = ⟨1, 2, 2⟩ em r₀ = (1, 1, 1), desenhado com 0.6 do seu comprimento. Suas componentes são os coeficientes da equação.", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "Um ponto r circulando r₀ dentro do plano, e o vetor r − r₀ de r₀ até ele. Ele permanece perpendicular a n o tempo todo.", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["ângulo em torno de r₀", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "O menor segmento da origem até o plano segue n e encontra o plano em (5/9)⟨1, 2, 2⟩.", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "A reta da seção 1.5 cruza o plano onde suas coordenadas satisfazem x + 2y + 2z = 5, em t = −1.", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "Uma folha se transformando de cada quádrica na seguinte. Em cada uma, toda fatia paralela a um plano coordenado é uma seção cônica: uma elipse, uma parábola ou uma hipérbole.", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
