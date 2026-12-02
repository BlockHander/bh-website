// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Vetores de força", sub: "o que é uma força e como as forças se somam",
    body: `
      <p class="lede"><b>Estática</b> é o estudo dos corpos que não aceleram: pontes, guindastes, prateleiras, ossos. Todo problema dela se resume a uma exigência: as forças sobre o corpo precisam se equilibrar.</p>
      <p>Então, primeiro, o que é uma força. Uma força é um <b>vetor</b>: tem um <b>módulo</b> (quão forte, em newtons), uma <b>direção</b> (um ângulo, ou uma reta ao longo da qual atua) e um <b>ponto de aplicação</b> (onde atua sobre o corpo).</p>
      <p>Uma grandeza escalar, como uma massa ou um comprimento, tem apenas um valor. Dois escalares se somam como números; duas forças não. Uma tração de 300 N e uma de 400 N podem somar qualquer valor de 100 N a 700 N, dependendo do ângulo entre elas.</p>
      <p>Na figura, uma força de ${M.EYE.F} N puxa um parafuso de olhal enquanto a sua direção varia de ${M.EYE.a0}° a ${M.EYE.a1}°, medida no sentido anti-horário a partir do eixo <i>x</i>. O módulo nunca muda; o efeito sobre o parafuso, sim.</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "Uma força em um parafuso de olhal",
  },
  {
    kicker: '1.1', title: "A regra do paralelogramo", sub: "somando duas forças",
    body: `
      <p class="lede">Duas forças que atuam em um ponto se somam como a diagonal do paralelogramo que formam. Essa diagonal é a <b>resultante</b> <b>F</b><sub>R</sub>.</p>
      <p>Metade do paralelogramo é um triângulo: deslize <b>F</b><sub>2</sub> para que a sua origem fique na ponta de <b>F</b><sub>1</sub> (ponta com origem), e <b>F</b><sub>R</sub> vai da primeira origem até a última ponta. Então as duas leis do triângulo dão a resposta:</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>em que φ é o ângulo do triângulo entre os dois lados, aqui 180° − ${P.between}° = ${P.inner}°.</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>A lei dos senos põe <b>F</b><sub>R</sub> a ${f(P.alpha)}° de <b>F</b><sub>1</sub>, ou seja, em ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}°. Note que ${f(P.R)} N é menor que ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N: forças em ângulo trabalham em parte uma contra a outra.</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "A regra do paralelogramo",
  },
  {
    kicker: '1.2', title: "Componentes retangulares", sub: "uma força como duas",
    body: `
      <p class="lede">Qualquer força em um plano pode ser substituída por duas <b>componentes</b> perpendiculares que somam de volta a ela: <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>.</p>
      <p>Com o ângulo θ a partir do eixo <i>x</i>, <i>F</i><sub>x</sub> = <i>F</i> cos θ e <i>F</i><sub>y</sub> = <i>F</i> sen θ. Os desenhos costumam dar um triângulo de inclinação em vez de um ângulo, e então não é preciso trigonometria: cada componente é a força vezes o seu lado sobre a hipotenusa.</p>
      <p>Esta força de ${C.F} N atua ao longo de uma rampa ${C.rise}-${C.run}-${C.hyp}:</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>Confira: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N, e o ângulo é tan⁻¹(3/4) = ${f(C.a, 2)}°.</p>
      <p>O sinal de uma componente indica o seu sentido: uma força que aponta para a esquerda tem <i>F</i><sub>x</sub> negativa. Guarde o sinal no número, não em um desenho de que você vai se esquecer.</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "Uma força de 500 N e as suas componentes",
  },
  {
    kicker: '1.3', title: "Somando muitas forças", sub: "some as componentes",
    body: `
      <p class="lede">Para três ou mais forças, o paralelogramo fica cansativo. Decomponha cada força em componentes, some as partes em <i>x</i>, some as partes em <i>y</i> e reconstrua uma única resultante.</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>soma</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> aponta para baixo e para a direita ao longo de uma rampa 12-5-13, então as suas partes são 260(12/13) = 240 N e −260(5/13) = −100 N.</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>Logo, <i>F</i><sub>R</sub> = ${f(M.SUMR)} N a ${f(M.SUMA)}° acima do eixo <i>x</i>. Na figura, as forças deslizam ponta com origem e a resultante vermelha fecha o polígono: a mesma resposta, desenhada.</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "Três forças somadas ponta com origem",
  },
  {
    kicker: '1.4', title: "Vetores cartesianos em 3D", sub: "três componentes e três ângulos",
    body: `
      <p class="lede">No espaço, uma força tem três componentes, <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>, as arestas de uma caixa cuja diagonal é a força.</p>
      <p>A sua direção é dada pelos <b>ângulos diretores</b> α, β, γ que ela forma com os eixos +<i>x</i>, +<i>y</i> e +<i>z</i>. Os seus cossenos são as partes do vetor unitário <b>u</b> = <b>F</b>/<i>F</i>, então estão ligados entre si:</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>Esta força de ${CA.F} N tem α = ${CA.alpha}° e β = ${CA.beta}°. Então cos²γ = 1 − 0.25 − 0.5 = 0.25, logo cos γ = ±0.5; ela aponta para cima, então γ = ${f(CA.gamma, 0)}°.</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>A Estática desenha <i>z</i> para cima, como aqui. Somar forças em 3D funciona exatamente como em 1.3, com uma terceira coluna.</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "Uma força de 900 N e a sua caixa de componentes",
  },
  {
    kicker: '1.5', title: "Uma força ao longo de uma reta", sub: "vetores posição e F = F u",
    body: `
      <p class="lede">Cabos e escoras puxam ao longo do seu próprio comprimento. Quando o desenho dá dois pontos em vez de ângulos, escreva a força como o seu módulo vezes o vetor unitário ao longo da reta.</p>
      <p>Um cabo de sustentação vai do topo de um poste de ${PL.A[2]} m, A (${PL.A.join(', ')}) m, até uma âncora B (${PL.B.join(', ')}) m, e puxa com ${f(PL.F / 1000)} kN. O <b>vetor posição</b> de A a B é a ponta menos a origem:</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>Divida pelo comprimento para obter o vetor unitário e multiplique pela força:</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>O cabo puxa o topo do poste em direção à âncora: para fora, para o lado e para baixo. A parte de ${f(-PL.Fv[2], 0)} N para baixo é o motivo de os postes sustentados por cabos precisarem de fundações firmes.</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Um cabo de sustentação de um poste até a sua âncora",
  },
  {
    kicker: '1.6', title: "O produto escalar", sub: "quanto de uma força atua ao longo de uma reta",
    body: `
      <p class="lede">O <b>produto escalar</b> de dois vetores, <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ, dá duas coisas de que a Estática precisa: o ângulo entre duas retas e a parte de uma força ao longo de uma reta.</p>
      <p>Uma força <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N atua sobre um tubo que segue ao longo de (${D.u.join(', ')}), então o seu vetor unitário é <b>u</b> = (2/7, 3/7, 6/7). A parte ao longo do tubo:</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>O módulo da força é √(300² + 200² + 600²) = ${f(D.Fm, 0)} N, então o ângulo entre a força e o tubo é cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}°, e a parte transversal a ele é √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N.</p>
      <p>A parte ao longo do tubo o traciona no sentido do comprimento; a parte transversal o flete. O capítulo 3 usa o mesmo produto para achar o momento em relação a um eixo.</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "Uma força projetada sobre um tubo",
  },
];

export const PLATES = {
  eyebolt: { text: `Uma força, três coisas a saber: ${M.EYE.F} N, o seu ângulo a partir do eixo <i>x</i> e o parafuso de olhal em que atua. Aqui só o ângulo muda.`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "Duas forças em um ponto e a sua resultante: a diagonal do paralelogramo que formam, ou o terceiro lado do triângulo ponta com origem.",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N a ${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N a ${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N a ${f(P.aR)}°`]] },
  components: { text: "A força e as duas componentes perpendiculares que somam de volta a ela. Em uma rampa 3-4-5, elas valem 4/5 e 3/5 da força.",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "Três forças em uma placa de ligação, deslizadas ponta com origem. A resultante fecha o polígono; as suas componentes são as somas das componentes delas.",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "Uma força no espaço é a diagonal da caixa formada pelas suas três componentes. Os cossenos dos seus ângulos diretores são as partes do seu vetor unitário.",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "A força do cabo sobre o poste aponta de A para B. O seu vetor unitário é r<sub>AB</sub> dividido pelo comprimento do cabo.",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "A força se divide em uma parte ao longo do tubo (F · u) e uma parte transversal a ele. As duas são perpendiculares e somam de volta F.",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["ao longo do tubo", `${f(D.par)} N`], ["transversal", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
