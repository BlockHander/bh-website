// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Tempo e comprimento", sub: "o que relógios e réguas em movimento fazem",
    body: `
      <p class="lede">Dois relógios são construídos do mesmo jeito: um pulso de luz quicando entre dois espelhos, um tique por ida e volta. Um fica parado. O outro passa a ${M.LC.beta}<i>c</i>. Visto do solo, o pulso do relógio em movimento tem mais caminho a percorrer a cada tique, à mesma velocidade, então o relógio em movimento anda mais devagar.</p>
      <p>Na figura, quando o relógio em repouso deu ${M.LC.run / M.LC.P} tiques, o que se move deu ${M.LC.run / M.LC_PM}. Não há nada de errado com ele: qualquer relógio que se mova junto, inclusive o batimento cardíaco de um passageiro, desacelera pelo mesmo fator, ${f(M.LC_G, 2)}.</p>
      <p>Este capítulo parte de dois postulados e os segue até três resultados que já pareceram impossíveis: relógios em movimento andam mais devagar, objetos em movimento são mais curtos, e dois eventos simultâneos para um observador podem acontecer em momentos diferentes para outro.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "Um relógio de luz em repouso e outro se movendo a 0.6c",
  },
  {
    kicker: '1.1', title: "Os dois postulados", sub: "as leis da física e a velocidade da luz são as mesmas para todos",
    body: `
      <p class="lede">Antes de 1905, pensava-se que a luz era uma onda em um meio invisível, o <b>éter</b>, do mesmo modo que o som é uma onda no ar. A Terra se move pelo espaço a cerca de 30 km/s, então a luz deveria se mover mais rápido ou mais devagar pelo laboratório conforme sua direção, como o som faz com o vento.</p>
      <p>Em 1887, Michelson e Morley testaram isso. Seu interferômetro dividia um feixe de luz em dois braços em ângulo reto e o juntava de novo em um padrão de franjas claras e escuras. Girar o aparelho mudaria qual braço ficava de frente para o vento de éter e deslocaria as franjas. Com cerca de ${M.MM.L} m de percurso de luz em cada braço:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>Eles viram menos de um vigésimo disso: nenhum vento de éter. Einstein tomou o resultado como lei e construiu uma teoria sobre dois <b>postulados</b>:</p>
      <ol>
        <li>As leis da física são as mesmas em todo <b>referencial inercial</b>, isto é, para todo observador que se move com velocidade constante. Nenhum experimento pode dizer qual deles está “realmente” em repouso.</li>
        <li>A velocidade da luz no vácuo é a mesma, <i>c</i> = ${sci(M.C, 3)} m/s, em todo referencial inercial, qualquer que seja o movimento da fonte ou do observador.</li>
      </ol>
      <p>O segundo parece inofensivo, mas significa que dois observadores em movimento relativo medem a mesma velocidade para o mesmo clarão de luz. Como velocidade é distância sobre tempo, eles precisam discordar sobre distâncias e tempos. O resto do capítulo calcula em quanto.</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "O interferômetro gira; as franjas não se deslocam",
  },
  {
    kicker: '1.2', title: "Dilatação do tempo", sub: "um relógio em movimento anda mais devagar por γ",
    body: `
      <p class="lede">No relógio de luz, os espelhos estão a uma distância <i>L</i> um do outro. No referencial do próprio relógio, um tique dura Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>. Esse é o <b>tempo próprio</b>: o tempo entre dois eventos medido por um relógio presente nos dois.</p>
      <p>Visto do solo, o relógio se move a <i>v</i>, e em meio tique o pulso sobe enquanto o relógio avança <i>v</i>Δ<i>t</i>/2. O pulso percorre a diagonal de um triângulo retângulo, a <i>c</i>, pelo segundo postulado:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ, o <b>fator de Lorentz</b>, vale 1 em repouso e cresce sem limite quando <i>v</i> se aproxima de <i>c</i>:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>Exemplo.</b> Uma nave viaja a ${M.EX1.beta}<i>c</i>, então γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}. Enquanto ${f(M.EX1.ship, 2)} anos passam no relógio da nave, ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} anos passam na Terra.</p>
      <p>O efeito é simétrico: cada observador acha o relógio do outro lento. Isso não é uma contradição, porque comparar dois relógios separados exige uma regra para o que acontece “ao mesmo tempo” lá, e a seção 1.5 mostra que os observadores discordam justamente sobre isso.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "O pulso em movimento percorre uma diagonal mais longa",
  },
  {
    kicker: '1.3', title: "Múons: a dilatação do tempo medida", sub: "partículas que vivem demais",
    body: `
      <p class="lede">Raios cósmicos que atingem o topo da atmosfera produzem <b>múons</b>, primos pesados do elétron. Um múon em repouso decai com vida média de τ = ${f(M.MU.tau * 1e6, 3)} μs.</p>
      <p>Múons produzidos a ${f(M.MU.H / 1000, 0)} km de altura, a ${M.MU.beta}<i>c</i>, levam, pelos relógios do solo,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>para chegar ao chão: ${f(M.MU_LIVES, 1)} vidas médias. Sem a dilatação do tempo, a fração que sobreviveria seria <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)}, essencialmente nenhum. Na verdade, muitos chegam. O relógio do próprio múon anda mais devagar por γ = ${f(M.MU_G, 1)}, então ele experimenta apenas</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>Cerca de um quinto sobrevive. Na figura, ${M.MU.n} múons começam a descer. À esquerda, cada um vive sua própria vida média pelo relógio do solo; à direita, γ vezes mais. ${M.MU_REACH} dos ${M.MU.n} chegam ao solo.</p>
      <p>Frisch e Smith fizeram esse experimento em 1963, contando múons no topo do Monte Washington e ao nível do mar. Muito mais sobreviveram à descida do que a vida do múon permite, pelo fator que a dilatação do tempo prevê. Os aceleradores de partículas veem a mesma coisa todos os dias: partículas instáveis rápidas vivem γ vezes mais.</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "Múons atravessando 10 km de ar, com e sem dilatação do tempo",
  },
  {
    kicker: '1.4', title: "Contração do comprimento", sub: "um objeto em movimento é mais curto ao longo do seu movimento",
    body: `
      <p class="lede">Do ponto de vista do múon, ele está em repouso e o solo vem em sua direção a ${M.MU.beta}<i>c</i>. Ele vive seus ${f(M.MU.tau * 1e6, 2)} μs normais. Para chegar ao solo mesmo assim, a atmosfera precisa ser mais fina no referencial dele: ${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m, que ele percorre em ${us(M.MU_TP)} μs.</p>
      <p>Em geral, um objeto de <b>comprimento próprio</b> <i>L</i><sub>0</sub>, seu comprimento no referencial em que está em repouso, tem um comprimento menor em um referencial em que se move a <i>v</i>:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>Só o comprimento ao longo do movimento se contrai. Os comprimentos transversais são iguais para os dois observadores; caso contrário, os dois poderiam dizer quem estava se movendo, contra o primeiro postulado.</p>
      <p><b>Exemplo.</b> Uma nave de ${M.LEN.L0} m de comprimento em repouso passa a ${M.EX4.beta}<i>c</i> (γ = ${f(M.gamma(M.EX4.beta), 3)}). Medida do solo, ela tem ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m de comprimento.</p>
      <p>Medir o comprimento de um objeto em movimento significa marcar as duas pontas ao mesmo tempo. Na figura, a velocidade da nave sobe até ${M.LEN.bmax}<i>c</i> e volta, e seu comprimento na régua do solo encolhe e se recupera com γ.</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "Uma nave de 100 m, contraída ao longo do seu movimento",
  },
  {
    kicker: '1.5', title: "A relatividade da simultaneidade", sub: "“ao mesmo tempo” depende do referencial",
    body: `
      <p class="lede">Raios atingem as duas pontas de um trem em movimento. Um observador no solo, parado no meio, vê os dois clarões chegarem juntos e, como a luz de cada um percorreu a mesma distância à mesma velocidade, conclui que os raios foram <b>simultâneos</b>.</p>
      <p>Uma passageira no meio do trem está se movendo em direção ao clarão da frente e se afastando do de trás. Ela encontra primeiro o clarão da frente. No referencial dela, ela também está no meio entre os raios, e a luz de cada um se move a <i>c</i>, então ela conclui, igualmente correta, que a frente foi atingida primeiro.</p>
      <p>Os dois estão certos. Dois eventos em lugares diferentes que são simultâneos em um referencial não são simultâneos em um referencial que se move ao longo da linha que os une. O evento da frente (para onde esse referencial se move) vem primeiro, mais cedo por</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>em que Δ<i>x</i> é a distância entre os eventos no referencial em que eles são simultâneos.</p>
      <p><b>Exemplo.</b> Os raios estão a ${M.EX5.L} m um do outro no solo e o trem se move a ${M.EX5.beta}<i>c</i> (γ = ${f(M.EX5_G, 2)}). No referencial do trem, o raio da frente vem primeiro por</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>É isso que dissolve o enigma da seção 1.2. A afirmação de cada observador de que os relógios do outro andam devagar depende de ler dois relógios “ao mesmo tempo”, e eles discordam sobre quais são esses momentos.</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "Simultâneos para o solo, não para o trem",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "Um relógio de luz em repouso: um pulso de luz quicando entre dois espelhos. Cada ida e volta é um tique, de tempo próprio 2L/c.", facts: s => [["tiques neste ciclo", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["tique, na figura", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "O mesmo relógio se movendo a 0.6c. Visto do solo, seu pulso percorre uma diagonal mais longa à mesma velocidade, então cada tique leva γ vezes mais.", facts: s => [['γ', f(M.LC_G, 2)], ["tique, na figura", `${f(M.LC_PM, 1)} s`], ["tiques neste ciclo", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "O caminho do pulso em movimento, como o solo o vê. Meio tique é um triângulo retângulo: L na vertical, vΔt/2 na horizontal, cΔt/2 na diagonal.", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "O interferômetro de Michelson e Morley (1887) sobre uma laje de pedra flutuando em mercúrio, para poder girar suavemente enquanto se observavam as franjas.", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["percurso da luz por braço", `cerca de ${M.MM.L} m`]] },
  wind: { text: "A velocidade orbital da Terra. Se a luz viajasse por um éter, isto seria um vento de éter através do aparelho.", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "O deslocamento das franjas que um vento de éter causaria quando o aparelho gira (cinza) e o que foi visto (vermelho): nenhum.", facts: s => [["esperado, de pico a pico", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "menos de 0.02"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "Se o tempo não se dilatasse, cada múon viveria cerca de 2.2 μs pelo relógio do solo e percorreria apenas cerca de 660 m: quase nenhum chegaria ao chão.", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["percurso de uma vida média", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "O que é medido: o relógio de cada múon anda mais devagar por γ ≈ 10, então, no referencial do solo, ele vive dez vezes mais e cerca de um quinto chega ao chão.", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["chegada esperada", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "Uma nave de comprimento de repouso 100 m, como o solo a mede: mais curta ao longo do movimento por 1/γ, inalterada na transversal.", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "O comprimento próprio da nave: seu comprimento no referencial em que está em repouso. Todo outro observador a mede mais curta.", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "O fator de Lorentz γ = 1/√(1 − v²/c²). Abaixo de cerca de 0.1c, ele fica a menos de meio por cento de 1, e é por isso que a vida cotidiana nunca mostra esses efeitos.", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "Uma observadora parada no solo, a meio caminho entre os pontos atingidos pelos raios. Os dois clarões chegam juntos até ela, então, para ela, os raios foram simultâneos.", facts: () => [["chegada dos clarões", `ambos ${f(M.TR_MID, 2)} s depois (figura)`]] },
  train: { text: "O trem e uma passageira no meio dele, movendo-se para a direita a 0.6c. Ela encontra o clarão da frente antes que o de trás a alcance.", facts: () => [["clarão da frente depois de", `${f(M.TR_FRONT, 2)} s (figura)`], ["clarão de trás depois de", `${f(M.TR_BACK, 2)} s (figura)`]] },
  flashes: { text: "A luz de cada raio, viajando a c em todo referencial. Para o trem, o raio da frente aconteceu primeiro.", facts: () => [["Δt′ no exemplo", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
