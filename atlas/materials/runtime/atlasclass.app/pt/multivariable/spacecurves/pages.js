// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Curvas no espaço", sub: "um ponto que se move em três dimensões",
    body: `
      <p class="lede">Uma curva no plano precisava de duas funções de <i>t</i>. Uma curva no espaço precisa de três, uma para cada coordenada, e o cálculo trabalha em cada uma separadamente.</p>
      <p>A figura traça uma <b>hélice</b>, a forma de uma mola ou de uma escada em caracol. Ela dá voltas num círculo enquanto sobe a uma taxa constante, então sua sombra no piso é um círculo e sua altura é um relógio.</p>
      <p>Este capítulo faz a uma curva do espaço as perguntas que importam para o movimento. Para onde ela está indo? Qual é o seu comprimento? Com que intensidade ela se curva? E para um objeto em movimento: quais são a sua velocidade e a sua aceleração?</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "Uma hélice e sua sombra",
  },
  {
    kicker: '2.1', title: "Funções vetoriais", sub: "três coordenadas, um parâmetro",
    body: `
      <p class="lede">Uma <b>função vetorial</b> dá um vetor para cada valor de <i>t</i>. Desenhadas a partir da origem, as pontas dos vetores traçam uma <b>curva no espaço</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>As duas primeiras componentes sozinhas satisfazem <i>x</i>² + <i>y</i>² = 4. Todo ponto está, portanto, no cilindro de raio 2 em torno do eixo <i>z</i>, e a sombra no piso é esse círculo. A terceira componente sobe continuamente, subindo π/2 ≈ ${f(M.PITCH, 3)} por volta.</p>
      <p>Limites, continuidade, derivadas e integrais de <b>r</b>(<i>t</i>) são todos tomados <b>componente a componente</b>:</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>Assim, <b>r</b> é contínua onde as três componentes forem. A hélice é contínua para todo <i>t</i>.</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sen t, t/4⟩",
  },
  {
    kicker: '2.2', title: "Derivadas e retas tangentes", sub: "o limite dos vetores secantes",
    body: `
      <p class="lede">A derivada é o limite de um vetor secante, a corda de <b>r</b>(<i>t</i>) a <b>r</b>(<i>t</i> + <i>h</i>) dividida por <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>Para a hélice, <b>r</b>′(<i>t</i>) = ⟨−2 sen <i>t</i>, 2 cos <i>t</i>, 1/4⟩. Em <i>t</i> = π/3, o ponto é (1, √3, π/12) e <b>r</b>′ = ⟨−√3, 1, 1/4⟩. A secante azul, desenhada conforme <i>h</i> diminui, oscila até o vetor tangente vermelho:</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["parte em <i>x</i>", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>O limite é −√3 ≈ −1.732. A <b>reta tangente</b> no ponto segue <b>r</b>′: (1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩. Divida pelo comprimento para obter a <b>tangente unitária</b>, <b>T</b> = <b>r</b>′/|<b>r</b>′|.</p>
      <p>As regras usuais continuam valendo, com dois produtos a observar: (<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′, e o mesmo padrão para ×, mantendo a ordem.</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "Secantes se aproximando de r′",
  },
  {
    kicker: '2.3', title: "Comprimento de arco", sub: "somando a velocidade escalar",
    body: `
      <p class="lede">Num intervalo curto <i>dt</i>, o ponto percorre uma distância |<b>r</b>′(<i>t</i>)| <i>dt</i>. Somar esses trechos dá o <b>comprimento</b> da curva:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>Para a hélice, a rapidez nunca muda: |<b>r</b>′| = √(4 sen² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}. Uma volta, portanto, mede</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>Isso é um pouco mais que a circunferência da sombra, 4π ≈ ${f(4 * Math.PI, 3)}, porque a curva também sobe. As cordas vermelhas se aproximam do comprimento por baixo:</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>Medir ao longo da curva dá o <b>parâmetro de comprimento de arco</b> <i>s</i> = (√65/4)<i>t</i>. Uma curva escrita em termos de <i>s</i> se move com rapidez 1.</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "Cordas, se aproximando de uma volta",
  },
  {
    kicker: '2.4', title: "Curvatura", sub: "quão fortemente uma curva se dobra",
    body: `
      <p class="lede">A <b>curvatura</b> κ é a rapidez com que a tangente unitária gira por unidade de distância ao longo da curva. Uma reta tem κ = 0, e um círculo de raio <i>ρ</i> tem κ = 1/<i>ρ</i>:</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>Para a hélice, <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sen <i>t</i>, 0⟩, e a fórmula dá uma constante:</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>Isso é um pouco menos que o 1/2 da sua sombra de raio 2. Subir endireita a curva.</p>
      <p>O <b>círculo osculador</b> azul (o círculo “que beija”) tem raio 1/κ = 65/32 ≈ ${f(M.RHO, 3)} e é o círculo que melhor se ajusta à curva no ponto. Para um gráfico <i>y</i> = <i>f</i>(<i>x</i>), κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>. A parábola <i>y</i> = <i>x</i>² tem κ = 2 no vértice, e a curvatura cai em direção a 0 conforme a parábola se endireita.</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "O círculo que melhor se ajusta",
  },
  {
    kicker: '2.5', title: "O referencial móvel", sub: "T, N e B",
    body: `
      <p class="lede">Em cada ponto, três vetores unitários perpendiculares acompanham a curva:</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> aponta para onde a curva está indo. <b>N</b> aponta para o lado em que ela está girando, em direção ao centro do círculo osculador. <b>B</b>, o <b>binormal</b>, é perpendicular ao plano em que a curva está se dobrando.</p>
      <p>Para a hélice, <b>N</b> = ⟨−cos <i>t</i>, −sen <i>t</i>, 0⟩ sempre aponta diretamente para dentro, para o eixo, na horizontal. O binormal é ⟨sen <i>t</i>, −cos <i>t</i>, 8⟩/√65, que permanece inclinado ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° em relação à vertical e gira com a hélice.</p>
      <p>A rapidez com que <b>B</b> gira mede a <b>torção</b>, o desvio para fora do plano. Uma curva plana tem torção zero. A hélice tem torção constante 4/65.</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "T, N e B percorrendo a hélice",
  },
  {
    kicker: '2.6', title: "Movimento no espaço", sub: "velocidade e aceleração",
    body: `
      <p class="lede">Para um objeto em movimento, <b>r</b>′ é a <b>velocidade</b> <b>v</b>, |<b>v</b>| é a <b>rapidez</b>, e <b>v</b>′ é a <b>aceleração</b> <b>a</b>. No sentido inverso, integre a aceleração e use os valores iniciais.</p>
      <p>Uma bola sai do chão com <b>v</b>(0) = ⟨3, 2, 8⟩ m/s, e a gravidade dá <b>a</b> = ⟨0, 0, −9.8⟩ m/s². Integrando duas vezes a partir de <b>r</b>(0) = <b>0</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>Ela atinge o ponto mais alto quando <i>z</i>′ = 0, em <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s e a uma altura de ${f(M.ZTOP, 3)} m. Ela cai em <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s, a ${f(M.RANGE, 2)} m do ponto de lançamento, ao longo do chão.</p>
      <p>A aceleração se divide numa parte ao longo da trajetória e numa parte transversal a ela, <b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>:</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>No lançamento, <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s², então a bola está desacelerando. No ponto mais alto, <i>a</i><sub>T</sub> = 0 e todos os 9.8 m/s² curvam a trajetória.</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "Um projétil no espaço",
  },
];

export const PLATES = {
  hCurve: { text: "A hélice r(t) = ⟨2 cos t, 2 sen t, t/4⟩ para 0 ≤ t ≤ 4π: duas voltas em torno do eixo z, subindo π/2 por volta.", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "Projete cada ponto no piso e a hélice vira o círculo x² + y² = 4. A altura que ele esquece é t/4.", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["altura perdida", f(M.R(s.helix)[2])]] },
  hPoint: { text: "O ponto na ponta do vetor posição r(t), desenhado a partir da origem.", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "A hélice, e o ponto em que t = π/3: (2 cos π/3, 2 sen π/3, π/12) = (1, √3, π/12).", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "A corda até r(t + h), dividida por h. Conforme h diminui, ela oscila até a tangente e seu comprimento se aproxima da rapidez.", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "A derivada r′(π/3) = ⟨−√3, 1, 1/4⟩, desenhada a partir do ponto, e a reta tangente que passa por ele.", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "Uma volta da hélice, 0 ≤ t ≤ 2π. Sua rapidez é constante, então seu comprimento é rapidez × tempo.", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["círculo da sombra", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "Cordas retas entre pontos igualmente espaçados em t. Cada uma é mais curta que o arco que ela atravessa, então o total sobe até o comprimento por baixo.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["faltam", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "Todo ponto de uma hélice é igual a qualquer outro, então sua curvatura é a mesma em toda parte.", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["κ do círculo da sombra", '1/2']] },
  kCircle: { text: "O círculo osculador está no plano de T e N, tem raio 1/κ e seu centro fica a uma distância 1/κ ao longo de N. Ele coincide com a posição, a direção e a curvatura da curva no ponto.", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "O ponto onde o círculo toca. Seu centro fica logo depois do eixo z, 65/32 − 2 = 1/32 além dele.", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "A hélice, com o referencial desenhado onde o ponto está agora.", facts: s => [['t', f(s.frame)]] },
  fT: { text: "A tangente unitária T = r′/|r′|. Ela sobe com o mesmo ângulo em toda parte: sua parte em z é sempre 1/√65 ≈ 0.124.", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "A normal principal N = T′/|T′|, em direção ao centro de curvatura. Para a hélice, ela aponta na horizontal e diretamente para dentro, para o eixo.", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "O binormal B = T × N, perpendicular ao plano da curvatura. Para a hélice, ele se inclina o mesmo tanto em todo ponto e gira com ela.", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["ângulo em relação à vertical", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "A trajetória da bola, uma parábola no plano vertical que passa pelo ponto de lançamento ao longo de ⟨3, 2⟩. A linha tênue sob ela é a sua sombra.", facts: () => [['top', `${f(M.ZTOP, 3)} m a ${f(M.TTOP, 3)} s`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "A bola no instante t, e sua sombra no chão, que se move a √13 ≈ 3.606 m/s constantes.", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "A velocidade, tangente à trajetória, desenhada com 0.25 m por m/s. Só a sua parte em z muda.", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "A aceleração da gravidade, 9.8 m/s² diretamente para baixo em todo instante, desenhada com 0.1 m por m/s². Sua parte ao longo de v desacelera a bola na subida e a acelera na descida.", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};
