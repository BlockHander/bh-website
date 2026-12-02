// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Estados ligados", sub: "poços, níveis e o oscilador harmônico",
    body: `
      <p class="lede">Prenda uma partícula em uma região, por paredes, uma mola ou uma atração, e sua energia não pode mais assumir qualquer valor. Só certas ondas estacionárias cabem, e cada uma tem a própria energia. É daqui que vem o “quântico” da mecânica quântica.</p>
      <p>A figura mostra o caso mais simples: uma partícula presa entre duas paredes impenetráveis. Suas energias permitidas crescem como 1, 4, 9, 16…, e cada estado permitido é uma onda estacionária com uma corcova a mais que o anterior.</p>
      <p>Este capítulo resolve a equação de Schrödinger independente do tempo <i>Ĥ</i>ψ = <i>E</i>ψ para três potenciais: o poço quadrado infinito, o poço finito e o oscilador harmônico, e mostra como qualquer estado é construído a partir desses estados de energia.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "Uma partícula em uma caixa: níveis em n²",
  },
  {
    kicker: '3.1', title: "O poço quadrado infinito", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">Seja <i>V</i> = 0 para 0 &lt; <i>x</i> &lt; <i>L</i> e <i>V</i> = ∞ fora. A partícula não pode estar nas paredes, então ψ = 0 ali e, como ψ é contínua, ψ(0) = ψ(<i>L</i>) = 0. Dentro, a equação é −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ, resolvida por sen <i>kx</i> com <i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>.</p>
      <p>Anular-se em <i>x</i> = <i>L</i> exige <i>kL</i> = <i>n</i>π: um número inteiro de meios comprimentos de onda ao longo da caixa. Então</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>Não existe <i>n</i> = 0: ψ se anularia em todo lugar. A menor energia não é zero, como o princípio da incerteza exige de uma partícula confinada.</p>
      <p><b>Exemplo.</b> Um elétron em uma caixa de ${M.L} nm de largura:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>logo <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV e <i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV. Cair de 2 para 1 libera ${(M.E[1] - M.E[0]).toFixed(3)} eV, um fóton infravermelho de ${f(M.LAM21, 0)} nm. Reduza a caixa à metade e todo nível sobe quatro vezes: é por isso que pontos quânticos menores brilham mais azulados.</p>
      <p>Um próton preso em uma caixa do tamanho de um núcleo, ${M.NUC.L} fm, tem <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV: a massa maior e a caixa muito menor levam a escala de eV para MeV, as energias da física nuclear.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "Níveis em 1, 4, 9, 16 vezes E₁",
  },
  {
    kicker: '3.2', title: "Superposição e completeza", sub: "todo estado é uma soma dos φₙ",
    body: `
      <p class="lede">Os estados do poço são <b>ortonormais</b>, ∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub> (1 se <i>m</i> = <i>n</i>, senão 0), e <b>completos</b>: qualquer função permitida na caixa é uma soma deles (uma série de Fourier de senos),</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>Cada termo evolui com a própria fase <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup>, e é assim que a equação é resolvida para qualquer estado inicial. E os coeficientes significam algo: uma medição de energia dá <i>E</i><sub><i>n</i></sub> com probabilidade |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>, então</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>A figura constrói, termo a termo, uma partícula espalhada uniformemente pela metade esquerda da caixa. Os coeficientes |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> (azul) são as chances de cada energia, e somam cada vez mais perto de 1.</p>
      <p><b>Exemplo.</b> Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) tem <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup> para <i>n</i> ímpar e 0 para <i>n</i> par (o estado é simétrico em relação ao meio, então os estados antissimétricos estão ausentes). Então</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>A parábola é quase exatamente o estado fundamental, e sua energia média está um pouco acima de <i>E</i><sub>1</sub>. Ela nunca pode ficar abaixo: nenhum estado tem ⟨<i>H</i>⟩ abaixo do nível mais baixo, a ideia por trás do método variacional.</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "Construindo um estado a partir dos φₙ",
  },
  {
    kicker: '3.3', title: "O poço quadrado finito", sub: "caudas na região proibida",
    body: `
      <p class="lede">Torne as paredes finitas: <i>V</i> = 0 dentro de um poço de largura <i>L</i>, <i>V</i> = <i>V</i><sub>0</sub> fora. Para um estado ligado (<i>E</i> &lt; <i>V</i><sub>0</sub>), dentro ψ oscila como antes. Fora, onde uma partícula clássica nunca poderia estar, a equação vira ψ″ = κ<sup>2</sup>ψ com</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>A onda vaza para a parede e se extingue ao longo de uma <b>profundidade de penetração</b> 1/κ. Casar ψ e ψ′ nas paredes dá uma condição que só certas energias satisfazem. Com <i>z</i> = <i>kL</i>/2 e <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ, os estados pares satisfazem <i>z</i> tg <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), os ímpares −<i>z</i> cotg <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), resolvidas numericamente.</p>
      <p><b>Exemplo.</b> Um elétron em um poço de ${M.FW.V0.toFixed(2)} eV de profundidade e ${M.FW.L.toFixed(2)} nm de largura: <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}, o que permite ${M.FIN_N} estados ligados (um para cada π/2 que <i>z</i><sub>0</sub> excede, arredondado para cima):</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>poço infinito</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Todo nível fica abaixo do correspondente no poço infinito: vazar torna a onda efetivamente mais larga, então seu comprimento de onda é maior. O estado do topo, o mais próximo da borda, vaza mais longe. Um poço unidimensional, por mais raso que seja, sempre contém pelo menos um estado ligado.</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "Três estados ligados, vazando para as paredes",
  },
  {
    kicker: '3.4', title: "O oscilador harmônico", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">Perto do fundo de qualquer vale suave, o potencial é uma parábola, <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>. Assim, o oscilador harmônico quântico descreve vibrações moleculares, átomos em sólidos e, como Planck intuiu, cada modo da luz.</p>
      <p>Seus níveis são igualmente espaçados:</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>O estado fundamental é uma gaussiana com <b>energia do ponto zero</b> ½ħω: o oscilador nunca pode ficar completamente parado. Cada φ<sub><i>n</i></sub> é um polinômio de Hermite de grau <i>n</i> vezes essa gaussiana, com <i>n</i> nós.</p>
      <p>Um oscilador clássico com energia <i>E</i> volta onde <i>V</i> = <i>E</i>. O quântico é encontrado além desses <b>pontos de retorno</b>: no estado fundamental, ${(100 * M.HO_OUTSIDE).toFixed(1)}% do tempo (1 − erf 1, as caudas vermelhas).</p>
      <p><b>Exemplo.</b> O monóxido de carbono absorve luz infravermelha em ${M.CO.nu} cm<sup>−1</sup>, o salto de <i>n</i> = 0 para 1. Tratando a ligação como uma mola:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>com μ = ${(M.CO_MU / M.U).toFixed(3)} u a massa reduzida de C e O. Mesmo no zero absoluto, os dois átomos oscilam cerca de ${M.CO_X0.toFixed(0)} pm, contra uma ligação de 113 pm de comprimento.</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "Níveis igualmente espaçados em uma parábola",
  },
  {
    kicker: '3.5', title: "Operadores de escada", sub: "a⁺ e a⁻ sobem e descem os níveis",
    body: `
      <p class="lede">Dirac encontrou os níveis do oscilador sem resolver uma equação diferencial. Defina</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>De [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ (capítulo 5) seguem</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>e então <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ): <i>â</i><sub>+</sub> transforma um estado de energia <i>E</i> em um de energia <i>E</i> + ħω, e <i>â</i><sub>−</sub> em um de <i>E</i> − ħω. Eles são os <b>operadores de criação e de aniquilação</b>. Com estados normalizados |<i>n</i>⟩,</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>A escada deve ter um degrau inferior, pois a energia não pode ficar abaixo do fundo do potencial: <i>â</i><sub>−</sub>|0⟩ = 0. Essa equação de primeira ordem dá de imediato o estado fundamental gaussiano, e <i>Ĥ</i>|0⟩ = ½ħω|0⟩. Todo outro estado é |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!.</p>
      <p>A mesma álgebra aparece por toda a física. Na teoria quântica da luz, <i>â</i><sub>+</sub> cria um fóton em um modo e <i>â</i><sub>−</sub> destrói um: os pacotes <i>nhf</i> de Planck são os degraus dessa escada.</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "Sobe com a⁺, desce com a⁻",
  },
];

export const PLATES = {
  walls: { text: "Paredes infinitamente altas: a partícula nunca pode estar nelas, então sua função de onda é zero nas duas extremidades.", facts: () => [["largura L", `${M.L} nm (elétron)`]] },
  wlevels: { text: "As energias permitidas, Eₙ = n²E₁, desenhadas em escala: 1, 4, 9, 16 vezes a mais baixa.", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "Os estados estacionários, cada um desenhado sobre o seu nível: um número inteiro de meios comprimentos de onda ao longo da caixa. Cada um pulsa na própria frequência Eₙ/ħ.", facts: () => [['φₙ', "√(2/L) sen(nπx/L)"], ["nós internos", "n − 1"]] },
  target: { text: "O estado a construir: a partícula espalhada uniformemente pela metade esquerda da caixa, ψ = √(2/L) ali e 0 no resto.", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "A soma dos primeiros N termos cₙφₙ. Cada novo termo afia o degrau; o excesso no salto nunca desaparece de todo (o fenômeno de Gibbs).", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "Cada |cₙ|²: a probabilidade de que uma medição de energia dê Eₙ. Um a cada quatro termos é zero.", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`Σ até n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `Um poço finito: V = 0 dentro, ${M.FW.V0.toFixed(2)} eV fora.`, facts: () => [["profundidade V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "Onde E < V, uma partícula clássica nunca poderia estar. A quântica é encontrada ali, com sua onda decaindo como e^(−κ|x|).", facts: () => S.map((s, j) => [`1/κ, nível ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "Os níveis ligados, três deles: as energias em que uma cauda decrescente de cada lado pode ser casada com a onda de dentro.", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "Os níveis do oscilador, (n + ½)ħω: igualmente espaçados, começando meio degrau acima do fundo.", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "Os estados estacionários φₙ, cada um em seu nível: n nós, mais largos à medida que n cresce, cada um pulsando em (n + ½)ω.", facts: () => [['φ₀', "uma gaussiana"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "Os dois primeiros níveis de um poço infinitamente profundo da mesma largura, para comparação: os do poço finito ficam mais baixos.", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "Os estados ligados, cada um desenhado em seu nível: cosseno ou seno dentro, exponenciais decrescentes fora.", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "Um potencial parabólico, V = ½mω²x²: uma massa em uma mola, ou o fundo de qualquer vale suave.", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "A probabilidade do estado fundamental além dos pontos de retorno clássicos (ξ = ±1), onde V > E.", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "O operador de criação a⁺ leva um estado um degrau acima, ħω mais alto; o de aniquilação a⁻ o leva um degrau abaixo. Abaixo de |0⟩ não há nada: a⁻|0⟩ = 0.", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
