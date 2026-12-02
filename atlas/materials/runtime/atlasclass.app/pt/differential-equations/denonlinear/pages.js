// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Sistemas não lineares", sub: "equilíbrios, linearização e ciclos",
    body: `
      <p class="lede">Um pêndulo obedece a ${t(String.raw`\theta'' = -\sin\theta`)} (com comprimento igual a <i>g</i>, em quaisquer unidades). Como sistema, com ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>O seno o torna <b>não linear</b>: não existe fórmula para θ(<i>t</i>) em funções elementares. Mas o plano de fase ainda mostra tudo. Multiplique ${t(String.raw`\omega' = -\sin\theta`)} por ω e integre: a energia</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>é constante ao longo de cada trajetória, então as trajetórias são suas curvas de nível. Oscilações pequenas (<i>E</i> &lt; 1) são laços fechados em torno do repouso pendurado. As grandes (<i>E</i> &gt; 1) passam por cima e seguem para o lado: o pêndulo gira. Entre elas, em azul, está a <b>separatriz</b> <i>E</i> = 1, a oscilação que mal chega ao topo.</p>
      <p>Solto de 2 rad, o pêndulo leva ${f(M.PEND_PER)} para voltar, e não os ${f(M.SMALL_PER)} de uma oscilação pequena: oscilações grandes são mais lentas. Este capítulo lê essas imagens sem resolver: equilíbrios (7.1), predadores (7.2), competidores (7.3) e ciclos limite (7.4).</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "O pêndulo em seu plano de fase",
  },
  {
    kicker: '7.1', title: "Equilíbrios e linearização", sub: "aproximando um ponto fixo",
    body: `
      <p class="lede">Acrescente atrito: ${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}. O sistema ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} tem <b>equilíbrios</b>, pontos onde as duas taxas se anulam, em ω = 0 e ${t(String.raw`\sin\theta = 0`)}: pendurado para baixo (θ = 0, 2π) e equilibrado no topo (θ = π).</p>
      <p>Perto de um equilíbrio, um sistema não linear se comporta como um linear. Troque cada taxa pelo seu plano tangente, seus termos de Taylor de primeira ordem. A matriz das derivadas parciais é o <b>jacobiano</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>Em (0, 0): ${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}, ${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}. Um <b>sorvedouro espiral</b>: a oscilação se apaga.</li>
        <li>Em (π, 0): ${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}, ${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}. Uma <b>sela</b>: equilibrado no topo, ele cai.</li>
      </ul>
      <p>O tipo linear se mantém quando os autovalores têm partes reais não nulas (Hartman–Grobman); um centro não se mantém, pois um pequeno termo não linear pode transformá-lo em uma espiral lenta. O pêndulo vermelho gira uma vez por cima e se estabiliza em 2π, uma volta depois.</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "O pêndulo amortecido",
  },
  {
    kicker: '7.2', title: "Predador e presa", sub: "as equações de Lotka–Volterra",
    body: `
      <p class="lede">As presas <i>x</i> crescem quando sozinhas; os predadores <i>y</i> se extinguem quando sozinhos; os encontros, a uma taxa proporcional a <i>xy</i>, alimentam os predadores e custam presas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>Os equilíbrios são (0, 0), uma sela, e (${M.LV_EQ.join(', ')}), onde cada população mantém a outra estável. Ali o jacobiano é ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}, ${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}: um centro, em que a linearização sozinha não é confiável.</p>
      <p>Dividir as equações e separar as variáveis resolve a questão. A quantidade</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>é constante em toda solução, então as órbitas são suas curvas de nível fechadas. As populações oscilam para sempre: as presas explodem, os predadores seguem, as presas despencam, os predadores passam fome. À direita, as presas (azul) atingem o pico primeiro e os predadores (vermelho) depois delas.</p>
      <p>A órbita vermelha a partir de (3, 4.5) leva ${f(M.LV_PER)} para dar a volta; órbitas pequenas levam ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}. Na média de qualquer ciclo, as populações são iguais ao equilíbrio (3, 2).</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "Predador e presa",
  },
  {
    kicker: '7.3', title: "Espécies em competição", sub: "coexistência ou exclusão",
    body: `
      <p class="lede">Duas espécies que comem o mesmo alimento crescem, cada uma, de forma logística e se atrapalham mutuamente:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>Igualar as duas taxas a zero dá quatro equilíbrios. Seus jacobianos:</p>
      <ul>
        <li>(0, 0): λ = 1, 0.75, uma fonte. Populações pequenas crescem.</li>
        <li>(1, 0) e (0, 0.75): selas (λ = −1, 0.25 e 0.25, −0.75). Qualquer uma das espécies, sozinha, pode ser invadida pela outra.</li>
        <li>(0.5, 0.5): λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)}, um <b>nó estável</b>.</li>
      </ul>
      <p>Toda trajetória com as duas espécies presentes termina em (0.5, 0.5): elas <b>coexistem</b>. A vermelha começa com <i>x</i> perto de sua capacidade de suporte e poucos de <i>y</i>; <i>y</i> invade e as duas se estabilizam juntas.</p>
      <p>O resultado depende de quanto cada espécie pressiona a outra. Aqui, qualquer espécie, em sua própria capacidade de suporte, ainda deixa espaço para a outra invadir (os dois pontos de uma só espécie são selas), então elas coexistem. Com rivalidade mais forte, esses pontos se tornam estáveis, o ponto do meio vira uma sela e uma espécie vence, qual delas dependendo do início: a <b>exclusão competitiva</b>.</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "Duas espécies se estabilizam juntas",
  },
  {
    kicker: '7.4', title: "Ciclos limite", sub: "uma órbita fechada isolada",
    body: `
      <p class="lede">O oscilador de van der Pol, de início um modelo de circuito de válvulas, tem um amortecimento que muda de sinal:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>Para |<i>x</i>| &lt; 1 o amortecimento é negativo e bombeia energia; para |<i>x</i>| &gt; 1 ele é positivo e a drena. O único equilíbrio, a origem, tem ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} e ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}: uma fonte espiral.</p>
      <p>Oscilações pequenas crescem e as grandes diminuem, então ambas se aproximam de uma única órbita fechada entre elas, o <b>ciclo limite</b> azul. Diferente das órbitas de um centro, ele é isolado: trajetórias vizinhas se enrolam nele em espiral, por dentro e por fora. Ele faz <i>x</i> oscilar entre ±${f(M.VDP_AMP)} com período ${f(M.VDP_PER)}, seja qual for o início.</p>
      <p>O <b>teorema de Poincaré–Bendixson</b> diz que essa é a única novidade no plano: uma trajetória limitada que se mantém longe dos equilíbrios deve se aproximar de uma órbita fechada. Em três dimensões há espaço para mais, inclusive o caos.</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "O ciclo limite de van der Pol",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "Em cada estado (θ, ω), a direção em que ele se move: (ω, −sin θ).", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "As trajetórias são curvas de nível da energia ω²/2 − cos θ: laços fechados abaixo da energia 1, curvas abertas acima.", facts: () => [["energias desenhadas", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "Energia exatamente 1: ω = ±2cos(θ/2). Leva uma eternidade para chegar ao topo.", facts: () => [["topo em", "θ = ±π"]] },
  pendEq: { text: "Pendurado para baixo, θ = 0 e ±2π: centros. Equilibrado no topo, θ = ±π: selas.", facts: () => [['stable', 'hanging'], ['unstable', "por cima"]] },
  pendRun: { text: "Solto de 2 rad em repouso: energia −cos 2, um laço fechado.", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "O pêndulo em si, oscilando com o ponto vermelho.", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "O campo amortecido: o atrito inclina cada seta em direção a ω = 0.", facts: () => [['damping', '0.5']] },
  dFamily: { text: "Toda trajetória se enrola em espiral até um repouso pendurado, algumas depois de girar por cima.", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "Sorvedouros espirais em (0, 0) e (2π, 0); uma sela em (π, 0).", facts: () => [["λ em 0", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["λ em π", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "A partir de (0.8, 2.8): passa por cima uma vez e depois se estabiliza em 2π.", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "As presas crescem quando os predadores estão abaixo de 2; os predadores crescem quando as presas estão acima de 3.", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "Órbitas fechadas em torno de (3, 2), curvas de nível de V = 0.25x − 0.75 ln x + 0.5y − ln y.", facts: () => [["período de órbita pequena", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2): um centro, as duas populações estáveis. (0, 0): uma sela.", facts: () => [["λ em (3, 2)", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "Um ciclo a partir de (3, 4.5); V permanece o mesmo durante toda a volta.", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "O mesmo ciclo contra o tempo: as presas (azul) sobem e descem primeiro, os predadores (vermelho) seguem.", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "O campo de duas espécies em competição.", facts: () => [['equilibria', '4']] },
  cFamily: { text: "Com as duas espécies presentes, toda trajetória termina em (0.5, 0.5).", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) uma fonte; (1, 0) e (0, 0.75) selas (vazias); (0.5, 0.5) um nó estável (cheio).", facts: () => [["λ em (0.5, 0.5)", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "A partir de (1.3, 0.05): y invade e as duas se estabilizam em (0.5, 0.5).", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "O campo de van der Pol: x′ = y, y′ = (1 − x²)y − x.", facts: () => [["λ em 0", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "O ciclo limite: a única órbita fechada, aproximada pelos dois lados.", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "A partir de (0.1, 0), perto da origem instável: ela se enrola para fora até o ciclo.", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "A partir de (−0.5, 3.4), por fora: ela se enrola para dentro até o ciclo.", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
