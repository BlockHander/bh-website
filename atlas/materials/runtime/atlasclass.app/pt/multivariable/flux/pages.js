// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Fluxo, Stokes e divergência", sub: "o que flui através de uma superfície",
    body: `
      <p class="lede">O Capítulo 6 somou um campo <i>ao longo</i> de uma curva. Este capítulo o soma <i>através</i> de uma superfície: quanta água atravessa uma rede a cada segundo, quanto campo elétrico sai de uma caixa fechada. Esse total é o <b>fluxo</b>.</p>
      <p>A figura mostra <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ saindo de uma esfera de raio 2. Em cada ponto, ele atravessa a superfície de frente.</p>
      <p>Duas novas derivadas de um campo, o <b>divergente</b> e o <b>rotacional</b>, levam aos dois últimos grandes teoremas. O <b>teorema de Stokes</b> relaciona o rotacional através de uma superfície com a circulação ao longo de sua borda. O <b>teorema do divergente</b> relaciona o fluxo para fora de uma superfície fechada com o divergente no seu interior.</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "F = ⟨x, y, z⟩ saindo de uma esfera",
  },
  {
    kicker: '7.1', title: "Rotacional e divergente", sub: "como um campo gira e se espalha",
    body: `
      <p class="lede">Para <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩, trate ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ como um vetor. Seu produto escalar com <b>F</b> é o <b>divergente</b>, e seu produto vetorial é o <b>rotacional</b>:</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>O divergente é um número: com que rapidez o escoamento se espalha a partir de um ponto. O rotacional é um vetor: sua direção é o eixo em torno do qual uma pequena roda de pás gira, e seu comprimento é o dobro da taxa de giro da roda.</p>
      <p>A espiral <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ tem div <b>S</b> = 1 + 1 = 2 e rot <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩. Suas partículas se afastam em espiral, e a roda gira a 1 radiano por segundo.</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>Duas identidades valem para qualquer <i>f</i> e <b>F</b> suaves: rot(∇<i>f</i>) = <b>0</b>, logo campos gradiente nunca giram, e div(rot <b>F</b>) = 0.</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "Espalhando e girando ao mesmo tempo",
  },
  {
    kicker: '7.2', title: "Superfícies paramétricas e área", sub: "uma superfície a partir de um retângulo",
    body: `
      <p class="lede">Uma curva precisa de um parâmetro; uma superfície precisa de dois. <b>r</b>(<i>u</i>, <i>v</i>) leva uma região do plano <i>uv</i> a uma superfície no espaço. O paraboloide <i>z</i> = <i>x</i>² + <i>y</i>² para <i>x</i>² + <i>y</i>² ≤ 1 é</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>com 0 ≤ <i>u</i> ≤ 1 e 0 ≤ θ ≤ 2π. Um pequeno retângulo Δ<i>u</i> por Δθ é levado a um pedaço quase paralelogramo, de lados <b>r</b><sub><i>u</i></sub>Δ<i>u</i> e <b>r</b><sub>θ</sub>Δθ. Sua área é |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ, então</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>Aqui <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sen θ, <i>u</i>⟩, de comprimento <i>u</i>√(1 + 4<i>u</i>²):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>O vetor <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> também é <b>normal</b> à superfície, o que a seção 7.3 vai usar. Para um gráfico <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>), a fórmula vira ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>.</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "Um pedaço: |r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "Fluxo através de uma superfície", sub: "a integral de superfície de F · n",
    body: `
      <p class="lede">Se <b>F</b> é a velocidade de um fluido, a quantidade que atravessa um pequeno pedaço por segundo é a parte de <b>F</b> ao longo da normal unitária <b>n</b>, vezes a área do pedaço. Somando tudo, obtém-se o <b>fluxo</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>A segunda forma não precisa de vetores unitários: <b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> carrega a direção e a área. Uma superfície precisa ser <b>orientada</b>, com um lado escolhido; numa superfície fechada, é o lado de fora. Trocar <b>n</b> troca o sinal.</p>
      <p><b>Para fora de uma esfera.</b> Na esfera de raio 2, <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ aponta diretamente para fora, com comprimento 2, então <b>F</b> · <b>n</b> = 2. O fluxo é 2 vezes a área 16π:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>Para cima através do paraboloide.</b> Para <b>F</b> = ⟨0, 0, 1⟩, <b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>, e ∬ <i>u du d</i>θ = π. Um escoamento vertical constante atravessa a tigela exatamente o mesmo que atravessa o disco plano sob ela.</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "Fluxo = 2 × 16π",
  },
  {
    kicker: '7.4', title: "Teorema de Stokes", sub: "o rotacional através de uma superfície, a partir da sua borda",
    body: `
      <p class="lede">Seja <i>S</i> uma superfície orientada cuja borda é a curva fechada <i>C</i>, percorrida de modo que <i>S</i> fique à sua esquerda quando você caminha ao longo de <i>C</i> com a cabeça na direção de <b>n</b>. Então</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>Este é o teorema de Green com a região plana elevada para o espaço. O giro de cada pedacinho cancela o dos vizinhos ao longo das bordas comuns, e só resta a borda externa.</p>
      <p>Tome o redemoinho <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩ e <i>C</i> a circunferência de raio 2 no plano <i>xy</i>, em sentido anti-horário vista de cima. Em <i>C</i>, <b>F</b> · <b>r</b>′ = 4, então a circulação é 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}.</p>
      <p>Do outro lado, rot <b>F</b> = ⟨0, 0, 2⟩ atravessa uma superfície que se estufa de um disco plano até uma hemisfera completa. Cada pedaço deixa passar 2 vezes a sua sombra no chão. As sombras sempre somam 4π, então o fluxo do rotacional é 8π todas as vezes.</p>
      <p>Assim, duas superfícies quaisquer com a mesma borda têm o mesmo fluxo de um rotacional. Um campo de rotacional nulo numa região sem buracos tem circulação zero em todo laço, que é de novo o teste de conservatividade da seção 6.4.</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "Qualquer calota, os mesmos 8π",
  },
  {
    kicker: '7.5', title: "O teorema do divergente", sub: "o fluxo que sai é igual ao que é produzido dentro",
    body: `
      <p class="lede">Seja <i>E</i> um sólido cuja fronteira <i>S</i> é uma superfície fechada, com <b>n</b> apontando para fora. Então</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>O divergente é a taxa com que o fluido é produzido num ponto. Tudo o que é produzido dentro precisa sair pela superfície.</p>
      <p><b>A bola.</b> Para <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩, div <b>F</b> = 3. Na bola de raio 2, 3 vezes o volume 32π/3 dá 32π, o fluxo encontrado na seção 7.3 sem tocar a esfera.</p>
      <p><b>O cubo.</b> Para <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩ em [0, 1]³, ∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}. Face por face: as faces em <i>x</i>, <i>y</i>, <i>z</i> = 1 deixam sair 1 cada uma, e as faces em 0 não deixam sair nada.</p>
      <p>Todo teorema deste livro tem uma só forma: a integral de uma derivada sobre uma região é igual à função na sua fronteira.</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["integrais de linha", "∫ ∇φ · <i>d</i><b>r</b>", "φ(fim) − φ(início)"], ["Green, Stokes", "∬ rot <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "Produzido dentro, escoando para fora",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩, desenhado com 0.15 do seu comprimento. Cada seta aponta em parte para longe da origem e em parte em torno dela.", facts: () => [["div S", '2'], ["rot S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "Partículas que se movem com velocidade S. Cada uma se afasta em espiral como r = r₀eᵗ enquanto gira a 1 radiano por segundo. Um pedaço delas cresce em área à taxa div S = 2 por unidade de área.", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "Uma roda de pás no escoamento gira à metade do rotacional, 1 radiano por segundo, em torno do vetor rotacional.", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["rot S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "O paraboloide z = x² + y² para x² + y² ≤ 1, como r(u, θ). As linhas da grade são u = constante e θ = constante.", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "A imagem de um pequeno retângulo no plano uθ, de 1/5 por π/6. É quase um paralelogramo.", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["área ≈", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u e r_θ (em preto) geram o pedaço. Seu produto vetorial (vermelho) é normal à superfície, e seu comprimento é a área por unidade de u θ.", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "A esfera de raio 2, orientada para fora.", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "F = ⟨x, y, z⟩ em pontos da esfera. Ali ele é igual a 2n, então F · n = 2 em todo ponto.", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "Um pedaço da esfera e sua normal. O fluxo através dele é F · n = 2 vezes a sua área.", facts: s => [["área do pedaço", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "Uma superfície cuja borda é a circunferência de raio 2. Sua altura vai de 0 (o disco) a 2 (a hemisfera).", facts: s => [['top', f(M.RC * s.stokes)], ["∬ rot F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "rot F = ⟨0, 0, 2⟩ em pontos da superfície. Através de cada pedaço, ele carrega 2 vezes a sombra do pedaço no chão.", facts: () => [["área da sombra", '4π']] },
  kEdge: { text: "A borda, em sentido anti-horário vista de cima. F · r′ = 4 em toda a volta.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "A bola de raio 2 e a esfera que é sua fronteira.", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "Partículas carregadas por F = ⟨x, y, z⟩ jorram do centro. div F = 3 em toda parte, então a bola produz 3 × 32π/3 = 32π por segundo, e tudo isso atravessa a esfera.", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};
