// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Oscilações forçadas", sub: "empurrando uma mola, e a ressonância",
    body: `
      <p class="lede">Empurre um balanço no ritmo do seu balançar e ele sobe mais a cada vez. Uma equação forçada acrescenta um termo de forçamento ao lado direito:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>A massa vermelha tem <i>m</i> = 1 e <i>k</i> = 1, então oscila naturalmente a ω₀ = 1 rad/s, e é empurrada por cos <i>t</i>, exatamente nessa frequência, sem nenhum amortecimento. Sua oscilação cresce por uma quantidade constante a cada ciclo, sem limite.</p>
      <p>O capítulo encontra soluções particulares de duas maneiras (4.1, 4.2) e depois estuda o que o forçamento faz com uma mola: batimentos (4.3), ressonância (4.4) e a resposta estacionária de um sistema amortecido (4.5).</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "Coeficientes a determinar", sub: "chute a forma da resposta",
    body: `
      <p class="lede">Toda solução de uma equação linear forçada é uma solução particular <i>Y</i> mais a solução geral da equação sem forçamento:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>Quando o forçamento é um polinômio, uma exponencial, um seno ou cosseno, ou produtos desses, <i>Y</i> tem a mesma forma, com coeficientes desconhecidos:</p>
      <table class="data">
        <tr><th>forçamento</th><th>tentativa</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td>polinômio de grau <i>n</i></td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} ou ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>Se um termo do chute já resolve a equação sem forçamento, multiplique o chute por <i>t</i> (ou ${t('t^2')}).</p>
      <p>Para ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)}, tente <i>Y</i> = <i>At</i> + <i>B</i>: ${t(String.raw`3A + 2At + 2B = 2t + 3`)}, então <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}, e <i>Y</i> = <i>t</i>. Com raízes −1 e −2,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>As exponenciais se extinguem, então toda solução termina ao longo da reta azul <i>Y</i> = <i>t</i>. A partir de <i>y</i>(0) = 1, <i>y</i>′(0) = 0: ${t(String.raw`y = t + e^{-t}`)}.</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "Variação de parâmetros", sub: "uma solução particular para qualquer forçamento",
    body: `
      <p class="lede">Quando o forçamento não é de uma dessas formas, como sec <i>t</i>, deixe as constantes variarem: procure ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}.</p>
      <p>Exigir ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} mantém <i>Y</i>′ simples, e a equação ${t(String.raw`y'' + p y' + q y = g`)} dá então</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>Para ${t(String.raw`y'' + y = \sec t`)} tome ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)}, com <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>A figura empilha as duas partes em um <i>t</i> que se move: ${t(String.raw`u_1\cos t`)} em cinza, depois ${t(String.raw`u_2\sin t`)} em azul, terminando no <i>Y</i> vermelho. O método funciona para qualquer <i>g</i> contínua; o preço são duas integrais que podem ser difíceis.</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "Batimentos", sub: "forçando perto da frequência natural",
    body: `
      <p class="lede">Uma mola sem amortecimento, ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}, parte do repouso. Sua frequência natural é 1; o empurrão é em ${M.BW}.</p>
      <p>Os coeficientes a determinar dão ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)}, e as condições iniciais acrescentam o movimento natural:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>A segunda forma vem de ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}. É uma onda rápida, na frequência média 0.9, dentro de um envelope lento ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)}.</p>
      <p>A oscilação cresce enquanto o empurrão e o movimento estão em fase, depois se reduz a nada quando saem de fase, a cada ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} unidades de tempo. Duas cordas de violão levemente desafinadas fazem o mesmo padrão no som: um tom que cresce e some.</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "Batimentos: ω = 0.8, ω₀ = 1",
  },
  {
    kicker: '4.4', title: "Ressonância", sub: "forçando exatamente na frequência natural",
    body: `
      <p class="lede">Para ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)} o chute ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} falha: ele resolve a equação sem forçamento. Multiplique por <i>t</i>.</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>A partir do repouso, com <i>F</i> = ω₀ = 1, essa é a solução inteira: ${t(String.raw`y = \tfrac{t}{2}\sin t`)}. O envelope ±<i>t</i>/2 (azul) cresce sem limite. É o limite dos batimentos quando ω → ω₀: o período de batimento ${t(String.raw`2\pi/|\omega_0 - \omega|`)} se torna infinito, e a oscilação nunca tem chance de se apagar.</p>
      <p>A cada ciclo o empurrão está em fase com a velocidade, então realiza sempre trabalho positivo, e a energia continua subindo. Em uma estrutura real, algo cede: o amortecimento limita a amplitude (4.5), ou a mola deixa de obedecer à lei de Hooke, ou ela se rompe.</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "Movimento forçado amortecido", sub: "transiente, regime estacionário e a curva de resposta",
    body: `
      <p class="lede">Acrescente amortecimento: ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}. A parte homogênea agora se extingue, o <b>transiente</b>, e o que resta é o <b>regime estacionário</b>, uma onda na frequência de forçamento:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>com defasagem ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}. A folha de cima traça <i>A</i> contra ω; a de baixo mostra o forçamento (azul) e a resposta (vermelho) para o ω que se move.</p>
      <ul>
        <li>Forçamento lento: <i>A</i> → <i>F</i>/<i>k</i> = 1, em fase (φ → 0).</li>
        <li>Perto de ω₀: <i>A</i> tem pico em ω ≈ ${f(M.W_PEAK, 3)} com <i>A</i> ≈ ${f(M.A_PEAK)}; em ω = 1 exatamente, <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)} e φ = π/2.</li>
        <li>Forçamento rápido: <i>A</i> → 0, e a massa se move em oposição ao empurrão (φ → π).</li>
      </ul>
      <p>Menos amortecimento deixa o pico mais alto e mais estreito. A mesma equação rege um circuito RLC, ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}, com indutância no lugar da massa, resistência no lugar do amortecimento e 1/<i>C</i> no lugar da rigidez: um rádio sintoniza uma estação colocando seu pico na frequência dela.</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) e o regime estacionário",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "Uma massa sem amortecimento em uma mola, m = 1 e k = 1: frequência natural 1 rad/s, período 2π.", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "A força de forçamento cos t, exatamente na frequência natural.", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "As retas ±t/2. A resposta as toca uma vez por oscilação.", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t: cada oscilação um pouco maior que a anterior.", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t: tente At + B, e igualar os termos em t e as constantes dá A = 1, B = 0.", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "Soluções para outras condições iniciais. As exponenciais se apagam, então todas encontram a reta.", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "A solução com y(0) = 1, y′(0) = 0: c₁ = 1, c₂ = 0.", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "Mais uma solução enquanto c₁ e c₂ percorrem um círculo.", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "As soluções de y″ + y = 0. Seu wronskiano é cos²t + sin²t = 1.", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t é indefinida em ±π/2, então a solução vive entre eles.", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "A solução particular por variação de parâmetros.", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t) (cinza) e u₂ sin t = t sin t (azul), empilhadas para formar Y.",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t). O ponto azul é onde ele volta a zero, em t = 10π.`, facts: () => [['amplitude', ff(M.BAMP)], ["silencioso a cada", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "A solução completa: uma onda a 0.9 dentro do envelope.", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "A resposta conforme o tempo passa.", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "A amplitude do regime estacionário contra a frequência de forçamento, para c = 0.25.", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `A maior resposta, em ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}.`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "A frequência de forçamento atual e sua amplitude.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "O empurrão, cos ωt.", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "O que sobra depois do transiente: a mesma frequência, multiplicada por A(ω) e atrasada por φ.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
