// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "A função de onda", sub: "a regra de Born e a equação de Schrödinger",
    body: `
      <p class="lede">Na mecânica quântica, tudo o que pode ser conhecido sobre uma partícula está contido em uma única função de valores complexos, sua <b>função de onda</b> Ψ(<i>x</i>, <i>t</i>). Ela não é uma onda em meio algum e não pode ser medida diretamente. Ela dá probabilidades.</p>
      <p>A figura desenha uma onda complexa como uma hélice: sua parte real ao longo da página, sua parte imaginária em sua direção. Cada ponto tem um tamanho e uma fase e, com o passar do tempo, a fase gira.</p>
      <p>Este capítulo apresenta as regras: o que Ψ significa (a regra de Born), como obter médias a partir dela (valores esperados), como o momento entra (como um operador), como Ψ muda no tempo (a equação de Schrödinger) e os estados especiais cujas probabilidades nunca mudam (estados estacionários).</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Uma onda complexa, desenhada como uma hélice",
  },
  {
    kicker: '2.1', title: "A regra de Born", sub: "|Ψ|² é uma densidade de probabilidade",
    body: `
      <p class="lede">A interpretação de Max Born (1926): a probabilidade de encontrar a partícula entre <i>a</i> e <i>b</i> no instante <i>t</i> é a área sob |Ψ|<sup>2</sup> ali,</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>Assim, |Ψ|<sup>2</sup> é uma probabilidade <i>por unidade de comprimento</i>, e Ψ tem unidades de 1/√comprimento. Como a partícula está em algum lugar, o total deve ser 1. Uma função de onda que satisfaz isso é <b>normalizada</b>:</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>Normalizando.</b> Tome Ψ = <i>A x</i>(<i>L</i> − <i>x</i>) dentro de uma caixa de 0 a <i>L</i>, zero fora. Então ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}, logo <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>).</p>
      <p><b>Exemplo.</b> O estado da figura é uma partícula no nível mais baixo de uma caixa de largura <i>L</i>, ψ = √(2/<i>L</i>) sen(π<i>x</i>/<i>L</i>). A chance de encontrá-la no primeiro quarto:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>Menos de um quarto, porque |ψ|<sup>2</sup> é pequeno perto da parede. Uma medição dá um lugar definido; a regra de Born diz com que frequência cada lugar aparece em muitas partículas preparadas de forma idêntica.</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "A área sob |ψ|² é uma probabilidade",
  },
  {
    kicker: '2.2', title: "Valores esperados", sub: "a média de muitas medições",
    body: `
      <p class="lede">Meça <i>x</i> em muitas partículas, todas preparadas no mesmo estado Ψ. Os resultados se dispersam, e seu histograma preenche |Ψ|<sup>2</sup>. A média deles é o <b>valor esperado</b>:</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>e a dispersão deles é o desvio padrão</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ não é o que se espera que uma medição isolada dê; pode até ser um lugar onde a partícula nunca é encontrada (um nó).</p>
      <p><b>Exemplo.</b> O estado fundamental da caixa, |ψ|<sup>2</sup> = (2/<i>L</i>) sen<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>Para um elétron em uma caixa de largura ${M.L} nm, σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm. A figura desenha ${M.EXP.n} medições: sua média e sua dispersão se aproximam desses valores à medida que a contagem cresce.</p>
      <p>A mesma receita vale para qualquer função de <i>x</i>: ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>, por exemplo.</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "As medições preenchem |ψ|²",
  },
  {
    kicker: '2.3', title: "O momento como operador", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">Uma onda de número de onda definido, Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, tem o momento de de Broglie <i>p</i> = ħ<i>k</i>. Derivá-la traz esse <i>k</i> para baixo:</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>Assim, na mecânica quântica o momento se torna um <b>operador</b>, uma instrução que age sobre Ψ:</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>A onda plana é uma <b>autofunção</b> de <i>p̂</i>: agir sobre ela devolve a mesma função vezes um número, seu momento. Note que |Ψ|<sup>2</sup> = 1 em todo lugar: um momento definido significa uma posição completamente desconhecida, como o princípio da incerteza exige.</p>
      <p><b>Exemplo.</b> Um elétron com λ = ${M.PW.lam} nm tem <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>, logo</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Uma função de onda real, como uma onda estacionária em uma caixa, tem ⟨<i>p</i>⟩ = 0: a integral acima é então puramente imaginária, e um valor esperado deve ser real, de modo que ela se anula. Ela é composta em partes iguais por <i>e</i><sup><i>ikx</i></sup> e <i>e</i><sup>−<i>ikx</i></sup>, movendo-se para a esquerda e para a direita.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Um momento definido: e^(ikx)",
  },
  {
    kicker: '2.4', title: "A equação de Schrödinger", sub: "como Ψ muda no tempo",
    body: `
      <p class="lede">A equação de Erwin Schrödinger (1926) é para a mecânica quântica o que <i>F</i> = <i>ma</i> é para a mecânica: dados Ψ agora e a energia potencial <i>V</i>(<i>x</i>), ela fixa Ψ em todo instante posterior.</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>O lado direito é o <b>hamiltoniano</b>, o operador de energia total <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>, agindo sobre Ψ.</p>
      <p>Para uma partícula livre (<i>V</i> = 0), uma onda plana a resolve se ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, isto é, <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>. Como ω cresce com <i>k</i><sup>2</sup>, dobrar o número de onda faz a fase girar quatro vezes mais rápido (as duas hélices da figura). As cristas se movem com a <b>velocidade de fase</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>, metade da velocidade da partícula. Para o elétron de ${M.PW.lam} nm: <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s, cristas a ${sci(M.PW_VPH)} m/s. (O capítulo 4 mostra que um pacote, a própria partícula, se move com a velocidade inteira.)</p>
      <p>A equação é linear: se Ψ<sub>1</sub> e Ψ<sub>2</sub> são soluções, qualquer <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub> também é. Esse é o <b>princípio da superposição</b> por trás das duas fendas. E ela mantém a probabilidade total em 1 o tempo todo, de modo que uma função de onda normalizada uma vez continua normalizada.</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "O dobro de k, quatro vezes o ω",
  },
  {
    kicker: '2.5', title: "Estados estacionários", sub: "separação de variáveis",
    body: `
      <p class="lede">Quando <i>V</i> não depende do tempo, tente Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>). A equação se divide em duas: φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>, e ψ deve satisfazer a <b>equação de Schrödinger independente do tempo</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>Suas soluções são os estados de energia definida. Em cada um, só a fase gira, então |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> nunca muda: um <b>estado estacionário</b> (no topo da figura). Todo valor esperado nele é constante.</p>
      <p>Tudo o que se move é uma superposição de estados estacionários de energias diferentes. Para dois deles,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>que oscila de um lado para o outro com período <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) (embaixo).</p>
      <p><b>Exemplo.</b> Um elétron em uma caixa de ${M.L} nm tem <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV e <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV (capítulo 3). Em (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ oscila ${M.XAMP.toFixed(3)}<i>L</i> de cada lado do meio. Uma medição de energia dá ${M.E1.toFixed(3)} eV ou ${M.E2.toFixed(3)} eV, cada uma metade das vezes, nunca a média de ${M.E_MEAN.toFixed(3)} eV.</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "Um estado estacionário e dois que oscilam",
  },
];

export const PLATES = {
  wave1: { text: "Uma onda plana e^(i(kx − ωt)), desenhada como uma hélice: parte real para cima, parte imaginária em sua direção. A seta na extremidade esquerda é ψ em x = 0 como um ponto no plano complexo, girando a ω.", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "1 em toda parte"]] },
  wave2: { text: "Uma onda com o dobro do número de onda: o dobro do momento, quatro vezes a energia, então sua fase gira quatro vezes mais rápido.", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "A densidade de probabilidade de uma onda plana: a mesma em todo x. Um momento definido deixa a posição completamente desconhecida.", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "As paredes de um poço quadrado infinito: a partícula não pode estar além delas, então ψ é zero ali.", facts: () => [['width', 'L']] },
  psi: { text: "A própria função de onda. Seu valor não é uma probabilidade; pode ser negativo ou complexo.", facts: () => [['ψ(x)', "√(2/L) sen(πx/L)"], ['units', '1/√length']] },
  rho: { text: "A densidade de probabilidade |ψ|²: probabilidade por unidade de comprimento. Sua área total é 1.", facts: () => [['peak', "2/L em x = L/2"], ['area', '1']] },
  area: { text: "A probabilidade de encontrar a partícula entre 0 e b: a área sob |ψ|² até b.", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "Um histograma de posições medidas, cada uma de uma partícula nova no mesmo estado, em escala para que sua área seja 1.", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|², a curva da qual o histograma se aproxima à medida que as medições se acumulam.", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "A média acumulada das medições, aproximando-se de ⟨x⟩ = ∫x|ψ|² dx = L/2.", facts: s => { const n = M.expN(s.c); return [["média até agora", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "Um desvio padrão de cada lado da média, aproximando-se de σx.", facts: s => { const n = M.expN(s.c); return [["dispersão até agora", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "O estado fundamental Ψ₁ = φ₁(x)e^(−iE₁t/ħ). Sua forma nunca muda; só sua fase gira.", facts: () => [["E₁ (1 nm, elétron)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²: a fase se cancela, então a densidade de probabilidade é a mesma em todo instante.", facts: () => [["muda no tempo", 'no']] },
  super: { text: "|Ψ|² para (φ₁ + φ₂)/√2. O termo cruzado gira a (E₂ − E₁)/ħ, então a probabilidade oscila de um lado para o outro.", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["⟨x⟩ agora", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt, oscilando em torno do meio do poço.", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
