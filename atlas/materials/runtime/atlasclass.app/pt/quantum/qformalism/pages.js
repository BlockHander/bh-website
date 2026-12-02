// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "O formalismo", sub: "estados como vetores, observáveis como operadores",
    body: `
      <p class="lede">Funções de onda se somam, se multiplicam por escalares e têm sobreposições, exatamente como setas. A mecânica quântica leva isso ao pé da letra: um estado é um vetor de comprimento 1 em um espaço de estados possíveis, uma grandeza mensurável é um operador que age sobre esses vetores, e toda probabilidade é o quadrado de uma projeção.</p>
      <p>A figura mostra um estado em um espaço com três estados de base. Suas componentes ao longo dos três eixos são as amplitudes; seus quadrados, as barras, são as chances de encontrar o sistema em cada um, e sempre somam 1.</p>
      <p>Essa é a linguagem de todo sistema quântico, do spin de um elétron (duas dimensões) a uma partícula em uma reta (infinitas). Este capítulo apresenta suas regras: a notação de Dirac, os operadores hermitianos, o postulado da medição, os comutadores e o princípio da incerteza geral, e a evolução temporal.</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "Um estado é um vetor unitário",
  },
  {
    kicker: '5.1', title: "Estados como vetores", sub: "kets, bras e produtos internos",
    body: `
      <p class="lede">A notação de Paul Dirac escreve um estado como um <b>ket</b> |ψ⟩. Os kets vivem em um espaço vetorial complexo com um produto interno, um <b>espaço de Hilbert</b>. Para funções de onda, o produto interno é uma integral:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| é um <b>bra</b>: a metade esquerda do colchete. Um estado está normalizado quando ⟨ψ|ψ⟩ = 1. Dada uma base ortonormal |<i>n</i>⟩ (⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>), qualquer estado é uma soma de kets da base, com componentes obtidas por projeção:</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>Os φ<sub><i>n</i></sub> do poço do capítulo 3 formam uma dessas bases, e os <i>c</i><sub><i>n</i></sub> de lá são exatamente essas componentes.</p>
      <p><b>Exemplo.</b> Em três dimensões, |ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14. Suas probabilidades são</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>Com |φ⟩ = (|1⟩ + |2⟩)/√2, a sobreposição é ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}, e |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} é a probabilidade de que um sistema em |ψ⟩ seja encontrado em |φ⟩.</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "Componentes são projeções",
  },
  {
    kicker: '5.2', title: "Observáveis", sub: "operadores hermitianos, autovalores reais",
    body: `
      <p class="lede">Toda grandeza mensurável, um <b>observável</b>, é um operador linear <i>Â</i>. Seu valor esperado em |ψ⟩ é ⟨ψ|<i>Â</i>|ψ⟩ e, como uma média medida deve ser real para todo estado, <i>Â</i> deve ser <b>hermitiano</b>, igual à sua própria transposta conjugada:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>Os estados especiais de um operador são seus <b>autovetores</b>: <i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩. Para um operador hermitiano, os autovalores <i>a</i> são reais, autovetores com autovalores diferentes são ortogonais e formam uma base completa. A figura aplica</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>a todo vetor unitário. A maioria sai girada além de esticada. Duas direções saem apenas esticadas: (1, 1)/√2 por ${M.EIG[0].val} e (1, −1)/√2 por ${M.EIG[1].val}. Esses são os autovetores, e são perpendiculares.</p>
      <p>Operadores conhecidos: <i>x̂</i> multiplica por <i>x</i>, <i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>, e o hamiltoniano <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>), cujos autovetores são os estados estacionários do capítulo 3. Posição e momento têm espectros contínuos: suas “autofunções” δ(<i>x</i> − <i>x</i><sub>0</sub>) e <i>e</i><sup><i>ipx</i>/ħ</sup> não são normalizáveis e são usadas por meio de integrais, não de somas.</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "Autovetores mantêm a direção",
  },
  {
    kicker: '5.3', title: "Medição", sub: "um autovalor e, depois, um novo estado",
    body: `
      <p class="lede">O postulado da medição, em três partes:</p>
      <p>1. Uma medição de <i>A</i> dá um dos autovalores <i>a</i><sub><i>n</i></sub> de <i>Â</i>, e nada mais.<br>2. Ela dá <i>a</i><sub><i>n</i></sub> com probabilidade |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup> (regra de Born).<br>3. Logo depois, o estado é |<i>a</i><sub><i>n</i></sub>⟩: medir de novo imediatamente dá o mesmo resultado.</p>
      <p>A etapa 3, o <b>colapso</b>, não é produzida pela equação de Schrödinger, e o que ela significa fisicamente ainda é discutido (Copenhague, muitos mundos, decoerência). As regras para calcular o que será observado não estão em dúvida.</p>
      <p><b>Exemplo.</b> Tome o operador <i>A</i> da última página, com autovalores 3 e 1, e o estado</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(a figura o desenha a ${M.MS.th}° de |<i>a</i><sub>1</sub>⟩). Cada medição dá 3 com probabilidade ${M.P1.toFixed(2)} ou 1 com probabilidade ${M.P2.toFixed(2)}, e a seta se fixa nesse eixo. Sobre muitas cópias:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>Nenhuma medição isolada jamais dá 2.5. Se |ψ⟩ fosse um autovetor, σ<sub><i>A</i></sub> seria zero: o resultado seria certo.</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "Medido: o estado se fixa em um eixo",
  },
  {
    kicker: '5.4', title: "Comutadores e incerteza", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">Operadores não precisam comutar: <i>ÂB̂</i> pode diferir de <i>B̂Â</i>. As rotações mostram isso (a figura gira um livro 90° em torno de <i>x</i> e depois de <i>z</i>, e de <i>z</i> e depois de <i>x</i>; ele termina de modo diferente). O <b>comutador</b> mede a diferença:</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>O segundo resulta de agir sobre qualquer <i>f</i>: <i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>. Para quaisquer dois observáveis vale a desigualdade de Robertson (1929):</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>Com <i>x</i> e <i>p</i>, é o σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2 de Heisenberg. Observáveis que comutam são <b>compatíveis</b>: compartilham uma base de autovetores e ambos podem ser conhecidos exatamente, como <i>Ĥ</i>, <i>L̂</i><sup>2</sup> e <i>L̂<sub>z</sub></i> no hidrogênio (capítulo 6). Os incompatíveis não: as três componentes do momento angular satisfazem [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, a mesma regra das rotações que elas geram.</p>
      <p>O tempo não é um operador, mas vale uma relação <b>energia–tempo</b> no sentido de que um estado que dura τ tem uma dispersão de energia de cerca de ħ/τ. O estado 2p do hidrogênio vive τ = ${M.TAU2P * 1e9} ns, então sua linha tem largura natural ħ/τ = ${sci(M.WIDTH_EV)} eV, ou 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz.</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "Duas rotações, duas ordens, dois resultados",
  },
  {
    kicker: '5.5', title: "Evolução temporal", sub: "Ehrenfest: as médias se movem classicamente",
    body: `
      <p class="lede">A equação de Schrödinger <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ é resolvida, para um <i>Ĥ</i> independente do tempo, pelo <b>operador de evolução temporal</b>:</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>Ele é unitário: gira o vetor de estado sem mudar seu comprimento, e assim a probabilidade se conserva. Qualquer valor esperado varia como</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>de modo que um observável que comuta com <i>Ĥ</i> é <b>conservado</b>. Para <i>x</i> e <i>p</i>, isso dá o <b>teorema de Ehrenfest</b> (1927):</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>As médias obedecem às leis de Newton, com a força média sobre o pacote. Onde a força quase não muda ao longo do pacote, como para qualquer coisa grande, o centro se move exatamente como uma partícula clássica. Para um oscilador harmônico, a força é linear em <i>x</i>, então isso vale exatamente em qualquer tamanho: uma gaussiana do estado fundamental deslocada (um <b>estado coerente</b>, a figura) oscila de um lado para o outro com ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>, mantendo sua forma. A luz laser está em estados coerentes desse tipo.</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "O pacote oscila com a bola",
  },
];

export const PLATES = {
  basis: { text: "Três estados de base ortonormais: cada um de comprimento 1, cada um perpendicular aos outros.", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "O estado |ψ⟩: um vetor de comprimento 1. Sua direção é a física; sua fase global não é.", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "As componentes cₙ = ⟨n|ψ⟩: até onde |ψ⟩ alcança ao longo de cada estado de base.", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "As probabilidades |cₙ|² de encontrar cada estado de base. Elas somam 1 porque |ψ⟩ tem comprimento 1.", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "Todo vetor unitário no plano.", facts: () => [] },
  ellipse: { text: "O que o operador A faz com cada um deles: o círculo vira uma elipse cujos eixos são os autovetores.", facts: () => [['semi-axes', "3 e 1"]] },
  eigen: { text: "Os autovetores de A, perpendiculares entre si. Ao longo deles, A apenas estica, pelo autovalor.", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "Um vetor de teste v (azul) e Av (vermelho), girando juntos. Só apontam para o mesmo lado em um autovetor.", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "Os autovetores de A: os únicos estados que uma medição de A pode deixar.", facts: () => [['|a₁⟩', "valor 3"], ['|a₂⟩', "valor 1"]] },
  mstate: { text: "Em cada tentativa: uma cópia nova preparada a 30° de |a₁⟩ e depois medida. Ela se fixa em |a₁⟩ três vezes em quatro.", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["esta tentativa", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "A proporção de cada resultado até agora, comparada com as previstas 3/4 e 1/4 (linhas pretas).", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["deram 3", `${t.n1}`]]; } },
  xthenz: { text: "Um livro girado 90° em torno de x e depois 90° em torno de z.", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "As mesmas duas rotações na outra ordem: 90° em torno de z e depois 90° em torno de x. O livro termina de modo diferente, porque as rotações não comutam.", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "Os eixos em torno dos quais se gira: x para a direita, z na sua direção.", facts: () => [] },
  well5: { text: "Um potencial harmônico, V = ½mω²x².", facts: () => [] },
  cohere: { text: "Um estado coerente: a gaussiana do estado fundamental, deslocada, oscilando de um lado para o outro sem se espalhar. Seu centro é ⟨x⟩.", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "Uma bola clássica solta do mesmo lugar. O teorema de Ehrenfest mantém ⟨x⟩ exatamente com ela, já que a força é linear em x.", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
