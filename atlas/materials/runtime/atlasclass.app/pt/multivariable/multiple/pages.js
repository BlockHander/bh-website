// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Integrais múltiplas", sub: "volume, uma coluna por vez",
    body: `
      <p class="lede">Uma integral simples soma tiras finas para obter uma área. Uma <b>integral dupla</b> soma colunas finas para obter um volume, e uma <b>integral tripla</b> soma pequenas caixas que preenchem um sólido.</p>
      <p>A figura coloca colunas sobre uma grade quadrada sob um teto curvo, cada uma tão alta quanto o teto no seu centro. À medida que a grade fica mais fina, o volume total delas se aproxima do volume sob a superfície.</p>
      <p>O capítulo mostra como calcular essas somas exatamente. Iterar uma integral simples dentro de outra. Passar para coordenadas polares, cilíndricas ou esféricas quando a região é redonda. Mudar de variáveis em geral com o jacobiano. No caminho, as mesmas integrais dão massa e centros de massa.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "Colunas sob uma superfície",
  },
  {
    kicker: '5.1', title: "Integrais duplas sobre retângulos", sub: "Somas de Riemann e o teorema de Fubini",
    body: `
      <p class="lede">Corte o retângulo <i>R</i> em pequenos quadrados de área Δ<i>A</i>, erga uma coluna de altura <i>f</i>(<i>x</i>, <i>y</i>) sobre cada um e some. O limite é a <b>integral dupla</b>, o volume sob a superfície:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>Para <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4 em [0, 2] × [0, 2], com cada coluna medida no seu centro:</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p>O <b>teorema de Fubini</b> dá o valor exato. Integre em <i>y</i> com <i>x</i> fixo e depois integre o resultado em <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>Num retângulo, qualquer ordem dá a mesma resposta.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n colunas, se aproximando de 12",
  },
  {
    kicker: '5.2', title: "Integrais duplas sobre regiões gerais", sub: "os limites seguem a fronteira",
    body: `
      <p class="lede">Quando a região <i>D</i> não é um retângulo, os limites internos passam a ser funções. Aqui <i>D</i> fica entre a parábola <i>y</i> = <i>x</i>²/2 e a reta <i>y</i> = <i>x</i>, que se encontram em <i>x</i> = 0 e <i>x</i> = 2.</p>
      <p>Fixe <i>x</i>. A fatia através de <i>D</i> vai de <i>y</i> = <i>x</i>²/2 até <i>y</i> = <i>x</i>, e sua área sob o teto <i>z</i> = 1 + <i>y</i> é</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>Varrer a fatia vermelha através de <i>D</i> soma o volume:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>A mesma região lida no outro sentido é 0 ≤ <i>y</i> ≤ 2 com <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>). Inverter a ordem de integração significa redesenhar os limites a partir da figura. Copiá-los não funciona. Com <i>f</i> = 1, a integral é simplesmente a área de <i>D</i>, aqui 2/3.</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "Uma fatia varrendo D",
  },
  {
    kicker: '5.3', title: "Integrais duplas em coordenadas polares", sub: "dA = r dr dθ",
    body: `
      <p class="lede">Uma região redonda é mais fácil de cortar ao longo de circunferências e raios. Uma caixa polar de <i>r</i> a <i>r</i> + Δ<i>r</i> e de θ a θ + Δθ tem área próxima de <i>r</i> Δ<i>r</i> Δθ. Ela é mais larga quanto mais longe, e é daí que vem o <i>r</i> extra:</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>O volume sob <i>z</i> = 2 − <i>r</i>²/2 sobre o disco <i>r</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["caixas polares", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>O valor exato é 4π ≈ ${f(M.V3, 3)}. As coordenadas polares também resolvem uma integral famosa. ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> sobre todo o plano é π, então ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> sobre toda a reta é √π.</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "Caixas polares sob um paraboloide",
  },
  {
    kicker: '5.4', title: "Massa e centro de massa", sub: "integrais com uma densidade",
    body: `
      <p class="lede">Uma placa fina com densidade ρ(<i>x</i>, <i>y</i>) (massa por unidade de área) tem massa ∬ ρ <i>dA</i>. Seu <b>centro de massa</b>, o ponto em que ela se equilibra, é a média de <i>x</i> e <i>y</i> ponderada pela densidade:</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>O triângulo 0 ≤ <i>y</i> ≤ 2 − <i>x</i>, com ρ = 1 + <i>x</i>, fica mais denso para a direita. Na figura, isso aparece como espessura:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>Logo (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR}). Com densidade uniforme, ela se equilibraria no centroide (2/3, 2/3). A massa extra à direita puxa o ponto de equilíbrio para a direita e, como o lado direito é estreito, um pouco para baixo.</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "Uma placa sobre um alfinete",
  },
  {
    kicker: '5.5', title: "Integrais triplas", sub: "somando um sólido",
    body: `
      <p class="lede">Uma <b>integral tripla</b> soma <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> sobre pequenas caixas que preenchem um sólido <i>E</i>. Com <i>f</i> = 1, é o volume de <i>E</i>, e com uma densidade, é a massa. Ela é calculada como três integrais simples aninhadas, com limites lidos a partir do sólido.</p>
      <p>O tetraedro cortado do primeiro octante por <i>x</i> + <i>y</i> + <i>z</i> = 2:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>A figura usa a ordem com <i>dz</i> por último. À altura <i>z</i>, a seção transversal é o triângulo <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>, de área (2 − <i>z</i>)²/2. Empilhando as fatias, obtém-se</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>Há seis ordens para uma integral tripla, e todas dão a mesma resposta. Escolha aquela cujos limites são os mais simples.</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "Uma fatia através do tetraedro",
  },
  {
    kicker: '5.6', title: "Coordenadas cilíndricas e esféricas", sub: "sólidos redondos, caixas redondas",
    body: `
      <p class="lede">As coordenadas <b>cilíndricas</b> são as coordenadas polares mais uma altura: (<i>r</i>, θ, <i>z</i>), com <i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ. As coordenadas <b>esféricas</b> usam a distância ρ até a origem, o ângulo φ medido a partir do semieixo <i>z</i> positivo e o mesmo θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>A caixa esférica vermelha mostra de onde vem o ρ² sen φ. Seus lados medem cerca de Δρ, ρ Δφ e ρ sen φ Δθ.</p>
      <p>O sorvete de casquinha dentro da esfera ρ = 2 e acima do cone φ = π/4 é uma caixa em coordenadas esféricas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>Isso dá cerca de ${f(M.V6, 3)}. Com φ indo até π, a mesma integral dá a bola inteira, 32π/3 ≈ ${f(M.BALL, 2)}.</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "Um sorvete de casquinha e uma caixa esférica",
  },
  {
    kicker: '5.7', title: "Mudança de variáveis", sub: "o jacobiano",
    body: `
      <p class="lede">Uma substituição <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>), <i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) estica pequenas áreas pelo valor absoluto do <b>jacobiano</b>:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>Para <i>x</i> = 2<i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p>O quadrado unitário no plano <i>u</i>, <i>v</i> é levado ao paralelogramo de vértices (0, 0), (2, 1), (3, 0) e (1, −1). Sua área é 3, e cada célula azul de área 1/16 cai numa célula vermelha de área 3/16. Logo</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>As coordenadas polares também são uma mudança de variáveis. Para <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sen θ, o jacobiano é <i>r</i>, que é o <i>r</i> de <i>r</i> <i>dr</i> <i>d</i>θ.</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "O quadrado unitário, esticado três vezes",
  },
];

export const PLATES = {
  bSurf: { text: "O teto z = 4 − x²/2 − y²/4 sobre o quadrado [0, 2] × [0, 2]. O volume sob ele é 12.", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "Uma coluna por quadrado, tão alta quanto o teto no centro do quadrado. O total delas é uma soma de Riemann.", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D: entre a parábola y = x²/2 embaixo e a reta y = x em cima, para 0 ≤ x ≤ 2.", facts: () => [['area', '2/3']] },
  iSurf: { text: "O teto z = 1 + y, erguido apenas sobre D.", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "A fatia com x fixo: y vai de x²/2 a x. Sua área A(x) é a integral interna, e o volume é ∫ A(x) dx.", facts: s => [['x', f(s.iter)], ["y de", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2, uma calota de paraboloide que encontra o piso em r = 2.", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "Caixas polares: anéis cortados em fatias. Cada uma tem área r Δr Δθ no seu raio médio, então as externas são maiores.", facts: s => { const w = M.WEDGES[s.polar]; return [["fatias × anéis", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "A placa triangular, desenhada com 0.25 de espessura por unidade de densidade: densidade 1 na borda esquerda, 3 na ponta direita.", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "O centro de massa, onde um alfinete mantém a placa na horizontal. Ela balança um pouco e continua em pé.", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "O centroide, o ponto de equilíbrio com densidade uniforme: a média dos vértices, (2/3, 2/3).", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "O tetraedro de vértices (0, 0, 0), (2, 0, 0), (0, 2, 0) e (0, 0, 2).", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "A fatia à altura z: o triângulo x + y ≤ 2 − z no primeiro quadrante.", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "O sorvete de casquinha: o cone φ = π/4 embaixo, coberto pela esfera ρ = 2.", facts: () => [['volume', f(M.V6, 4)], ["fração da bola", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "Uma caixa limitada por duas esferas, dois cones e dois semiplanos. Seu volume é cerca de ρ² sen φ Δρ Δφ Δθ.", facts: () => [["ρ de", "1.3 a 1.7"], ["φ de", "0.42 a 0.67"]] },
  sRho: { text: "A reta da origem até o canto mais distante da caixa: seu comprimento é ρ, seu ângulo a partir de +z é φ, e o ângulo da sua sombra no piso é θ.", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "O quadrado unitário do plano u, v, desenhado acima do plano x, y para que os dois possam ser distinguidos.", facts: () => [['area', '1']] },
  jImage: { text: "A imagem do quadrado por x = 2u + v, y = u − v: um paralelogramo de área 3 = |J| vezes a do quadrado.", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "Uma pequena célula e sua imagem. Uma transformação linear estica toda célula pelo mesmo fator, |J| = 3.", facts: s => [['cell', `${s.jac + 1} de 16`], ['area', '1/16 → 3/16']] },
};
