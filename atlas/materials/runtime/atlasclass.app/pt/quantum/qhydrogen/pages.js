// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "O átomo de hidrogênio", sub: "um próton, um elétron, resolvidos exatamente",
    body: `
      <p class="lede">O hidrogênio é o único átomo que a mecânica quântica resolve exatamente. Em 1926, Erwin Schrödinger colocou a atração de Coulomb do próton em sua nova equação e saíram os níveis de energia de Bohr, sem as órbitas ad hoc de Bohr, junto com as formas dos estados, os <b>orbitais</b>.</p>
      <p>A figura mostra três deles como nuvens de pontos: cada ponto é um lugar onde o elétron poderia ser encontrado, sorteado de |ψ|<sup>2</sup>. O estado fundamental 1s é uma bola, o 2p tem dois lóbulos e o 3d<sub><i>z</i>²</sub> tem dois lóbulos e um anel. Cada um gira devagar em torno de seu eixo, lembrando que são tridimensionais.</p>
      <p>Cada estado é fixado por três números inteiros: <i>n</i> (energia e tamanho), ℓ (momento angular e forma) e <i>m</i> (orientação). Este capítulo encontra de onde eles vêm e o que explicam: o espectro do hidrogênio e a organização da tabela periódica.</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "Três estados de um elétron",
  },
  {
    kicker: '6.1', title: "Um potencial central", sub: "separando r dos ângulos",
    body: `
      <p class="lede">O elétron sente a atração de Coulomb do próton, que depende apenas da distância <i>r</i>:</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>Para qualquer potencial que dependa apenas de <i>r</i>, a equação de Schrödinger em coordenadas esféricas se separa. Todo estado estacionário é uma parte radial vezes uma parte angular:</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>As partes angulares, os <b>harmônicos esféricos</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, são as mesmas para todo potencial central (6.2). Só a equação radial conhece <i>V</i>. Com <i>u</i> = <i>rR</i>, ela vira um problema unidimensional, como os do capítulo 3, em um <b>potencial efetivo</b>:</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>O termo acrescentado é uma <b>barreira centrífuga</b>: quanto mais momento angular, mais forte ela empurra o elétron para longe do núcleo. Resolvê-la dá o estado fundamental e o comprimento natural do átomo, o <b>raio de Bohr</b>:</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>A rigor, o próton também se move. Usar a <b>massa reduzida</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) no lugar de <i>m</i><sub>e</sub> diminui toda energia por um fator ${M.MU_RED.toFixed(5)}. Essa correção está em todo número deste capítulo.</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "O estado fundamental, 1s",
  },
  {
    kicker: '6.2', title: "Momento angular", sub: "L² e uma componente, nunca as três",
    body: `
      <p class="lede">O momento angular <b>L</b> = <b>r</b> × <b>p</b> se torna três operadores que não comutam: [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, e o mesmo em ordem cíclica. Assim, nenhum estado tem um vetor <b>L</b> definido. O que pode ser nítido ao mesmo tempo é o seu comprimento e uma componente, por convenção <i>L<sub>z</sub></i>:</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>com ℓ = 0, 1, 2, … e <i>m</i> = −ℓ, …, ℓ: 2ℓ + 1 valores. A figura mostra ℓ = 2. O comprimento é √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ, mas <i>L<sub>z</sub></i> só pode ser 2ħ, ħ, 0, −ħ ou −2ħ. Então <b>L</b> está sobre um de cinco cones, em um ângulo definido com <i>z</i>, com suas componentes <i>x</i> e <i>y</i> incertas (desenhadas como <b>L</b> girando em volta do cone).</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>Mesmo <i>m</i> = ℓ deixa <b>L</b> a ${M.CONES[0].deg.toFixed(1)}° do eixo: se ele estivesse ao longo de <i>z</i>, saberíamos que <i>L<sub>x</sub></i> e <i>L<sub>y</sub></i> são ambos zero, o que o comutador proíbe. As letras s, p, d, f para ℓ = 0, 1, 2, 3 vêm de descrições do século 19 das linhas espectrais: sharp (nítida), principal, diffuse (difusa), fundamental.</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "Cinco cones para ℓ = 2",
  },
  {
    kicker: '6.3', title: "Níveis de energia e o espectro", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">A equação radial tem soluções normalizáveis apenas para</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>com ℓ = 0 até <i>n</i> − 1. A energia depende só de <i>n</i>, então o nível <i>n</i> contém <i>n</i><sup>2</sup> estados (2<i>n</i><sup>2</sup> contando o spin). Com a massa reduzida, <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV, que é a energia de ionização medida do hidrogênio. Na figura, os níveis ficam em colunas por ℓ.</p>
      <p>Um salto entre níveis emite ou absorve um fóton que carrega a diferença, o que dá a <b>fórmula de Rydberg</b> (encontrada a partir das linhas em 1888):</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>Os saltos para <i>n</i> = 1 formam a série ultravioleta de <b>Lyman</b>, para <i>n</i> = 2 a série visível de <b>Balmer</b> (Hα ${nm(M.H_A)} nm, vermelha; Hβ ${nm(M.H_B)} nm), para <i>n</i> = 3 a série infravermelha de <b>Paschen</b>. (Os comprimentos de onda aqui são no vácuo; no ar, Hα é 656.3 nm.)</p>
      <p>Nem todo salto acontece. Um fóton carrega uma unidade de momento angular, então nas transições usuais (de dipolo elétrico) ℓ muda exatamente em um: <b>Δℓ = ±1</b>. A figura segue um elétron: um fóton ultravioleta de ${nm(M.ABS_41)} nm o leva de 1s a 4p; ele cai para 3d (${nm(M.PA_A)} nm, Paschen α), para 2p (${nm(M.H_A)} nm, Hα) e para 1s (${nm(M.LY_A)} nm, Lyman α). O estado 2s não tem um estado mais baixo com ℓ diferindo de um, então vive cerca de 0.12 s, umas 80 milhões de vezes mais que o 2p (1.6 ns).</p>
      <p>Efeitos mais finos desdobram um pouco esses níveis: a relatividade e o acoplamento spin–órbita (a <b>estrutura fina</b>, da ordem de α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> da energia, com α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}) e o magnetismo do próton, cujo desdobramento de 5.9 × 10<sup>−6</sup> eV do 1s dá a linha de rádio de 21 cm que mapeia o hidrogênio pela galáxia.</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "Sobe com um fóton, desce com três",
  },
  {
    kicker: '6.4', title: "Funções de onda radiais", sub: "a que distância o elétron está",
    body: `
      <p class="lede">A chance de encontrar o elétron entre <i>r</i> e <i>r</i> + <i>dr</i>, em qualquer direção, é a densidade de probabilidade radial, que leva em conta a área de cada casca:</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>Para o 1s ela tem pico em <i>r</i> = <i>a</i><sub>0</sub>, o raio de Bohr, mas a média fica mais longe, por causa da longa cauda:</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>A área sombreada é a chance de encontrar o elétron dentro de <i>r</i>. Dentro de um raio de Bohr ela é 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}: o elétron está mais vezes fora do que dentro.</p>
      <p>Cada <i>R</i><sub><i>n</i>ℓ</sub> tem <i>n</i> − ℓ − 1 <b>nós radiais</b>, esferas onde o elétron nunca é encontrado: o 2s tem um, em <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>. Os estados com ℓ = <i>n</i> − 1 não têm nenhum e têm pico em <i>n</i><sup>2</sup><i>a</i><sub>0</sub> (4<i>a</i><sub>0</sub> para 2p, 9<i>a</i><sub>0</sub> para 3d): os raios das órbitas de Bohr, como as distâncias mais prováveis. Os átomos crescem como <i>n</i><sup>2</sup>: em estados com <i>n</i> = 100, o hidrogênio tem cerca de um micrômetro de diâmetro.</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "Mais provável em a₀, em média 1.5 a₀",
  },
  {
    kicker: '6.5', title: "Orbitais e números quânticos", sub: "n, ℓ, m: as formas da química",
    body: `
      <p class="lede">Um orbital é |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup> desenhado no espaço. Sua forma vem de <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, seu tamanho de <i>R</i><sub><i>n</i>ℓ</sub>.</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>Os estados s são esféricos. O 2p<sub><i>z</i></sub> se anula no plano θ = 90°: dois lóbulos ao longo de <i>z</i>. O 3d<sub><i>z</i>²</sub> se anula em dois cones em θ = 54.7° e 125.3°, onde 3 cos<sup>2</sup>θ = 1: dois lóbulos e um anel. Cada orbital tem ℓ nós angulares (planos ou cones) e <i>n</i> − ℓ − 1 radiais, <i>n</i> − 1 no total.</p>
      <p>As nuvens da figura têm ${M.CLOUD_N} pontos cada uma, sorteados dessas densidades, em escalas diferentes (veja as barras). Os estados com <i>m</i> = ±1 são anéis em torno de <i>z</i>; os químicos os somam em pares para obter os orbitais reais p<sub><i>x</i></sub> e p<sub><i>y</i></sub>, cópias de p<sub><i>z</i></sub> ao longo dos outros eixos.</p>
      <p>Em átomos com mais elétrons, os mesmos rótulos sobrevivem, embora as energias agora dependam também de ℓ. Acrescente o spin do elétron (<i>m<sub>s</sub></i> = ±½, capítulo 7) e a regra de que dois elétrons não compartilham os quatro números, e as camadas comportam 2, 8, 18, 32: as linhas da tabela periódica.</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "Dois lóbulos e um anel: 3d",
  },
];

export const PLATES = {
  nuclei: { text: "O próton, o eixo z e uma barra de escala para cada nuvem. O próton é pequeno demais para ser visto nessa escala.", facts: () => [["raio do próton", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "O estado fundamental 1s: uma nuvem esférica, mais densa no próton.", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "O estado 2p com m = 0 (2p_z): dois lóbulos ao longo de z, nada no plano entre eles.", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "O estado 3d com m = 0 (3d_z²): dois lóbulos ao longo de z e um anel em torno do meio, separados por dois cones de valor zero.", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "O eixo z: a direção ao longo da qual a componente de L é nítida.", facts: () => [] },
  cones: { text: "Para ℓ = 2, L só pode estar sobre um de cinco cones, um para cada m. Todos os cones têm o mesmo comprimento de geratriz, √6 ħ.", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "O vetor momento angular: seu comprimento e sua componente z são nítidos, as componentes x e y não, desenhadas como uma volta em torno do cone.", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["ângulo com z", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "A componente z, Lz = mħ, um número inteiro de ħ.", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "Os níveis de energia, em colunas por ℓ (s, p, d, f). No hidrogênio, a energia depende só de n.", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0: acima dela o elétron já não está ligado.", facts: () => [["energia de ionização", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "O elétron, saltando 1s → 4p → 3d → 2p → 1s: ℓ muda em um a cada passo.", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "Os fótons: azul absorvido, vermelho emitido. Cada um carrega exatamente a energia entre os dois níveis, então seu comprimento de onda é λ = hc/ΔE.", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "P(r) para 1s: um único pico em a₀.", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "P(r) para 2s: uma pequena corcova interna, um nó em 2a₀ e depois o pico principal.", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "P(r) para 2p: um pico em 4a₀, sem nó.", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "P(r) para 3d: um pico em 9a₀, sem nó.", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "A área sombreada: a chance de encontrar um elétron 1s mais perto que r.", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "A distância mais provável (tracejada, a₀) e a média (contínua, 1.5a₀) para 1s.", facts: () => [["mais provável", "1 a₀"], ['average', "1.5 a₀"]] },
};
