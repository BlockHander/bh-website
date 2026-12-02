// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "A transformada de Laplace", sub: "transformando cálculo em álgebra",
    body: `
      <p class="lede">A transformada de Laplace transforma uma função do tempo <i>t</i> em uma função de uma nova variável <i>s</i>. Derivadas viram multiplicação por <i>s</i>, então uma equação diferencial vira um problema de álgebra.</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>A folha de cima mostra ${t(String.raw`e^{-st}f(t)`)} para ${t(String.raw`f(t) = e^{t/2}`)}; sua área vermelha é um único número. Mude <i>s</i> e a área muda: a folha de baixo registra cada área como uma altura. Essa curva é a transformada.</p>
      <p>A transformada brilha onde o capítulo anterior teve dificuldade: forçamentos que ligam e desligam (5.3), golpes súbitos (5.4) e a resposta a qualquer entrada (5.5).</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "Uma área para cada s",
  },
  {
    kicker: '5.1', title: "Definição e tabela", sub: "transformadas das funções usuais",
    body: `
      <p class="lede">Para ${t(String.raw`f(t) = e^{at}`)} a integral é ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)}, que é finita somente quando <i>s</i> &gt; <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>Com <i>a</i> = ½ e <i>s</i> = ${M.S_EX}, a área vermelha é ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}. Quando <i>s</i> cai em direção a ½, o integrando decai mais devagar, a área cresce e, em ½, ela se torna infinita: a reta tracejada.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>A transformada é linear, e multiplicar por ${t('e^{at}')} a desloca: ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}. Integrar por partes dá a regra que a torna útil:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>A integral existe sempre que <i>f</i> é contínua por partes e não cresce mais rápido que algum ${t(String.raw`Ce^{at}`)}.</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "Resolvendo problemas de valor inicial", sub: "transformar, resolver, inverter",
    body: `
      <p class="lede">Transforme a equação, condições iniciais incluídas, resolva para <i>Y</i>(<i>s</i>) e depois leia <i>y</i>(<i>t</i>) de volta na tabela.</p>
      <p>Para ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>Cada parte está na tabela, então</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>As condições iniciais entraram no começo, então não sobram constantes para ajustar. As raízes de ${t(String.raw`s^2 - s - 2`)}, os <b>polos</b> de <i>Y</i>, são as raízes da equação característica: cada polo <i>p</i> dá um termo ${t('e^{pt}')}. O polo em 2 faz a solução crescer; em <i>t</i> = 2 ela vale ${f(M.yivp(2))}, quase tudo vindo do termo azul.</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "Funções degrau", sub: "forçamento que liga e desliga",
    body: `
      <p class="lede">O degrau unitário ${t('u_c(t)')} vale 0 antes de <i>t</i> = <i>c</i> e 1 depois. Um pulso ligado de 1 a 4 é ${t(String.raw`u_1(t) - u_4(t)`)}.</p>
      <p>Atrasar uma função por <i>c</i> multiplica sua transformada por ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>Para ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>e ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} é a transformada de ${t(String.raw`1 - e^{-t}`)}. Deslocando-a por 1 e por 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>A resposta sobe em direção a 1 enquanto o forçamento está ligado, chega a ${f(M.ystep(M.OFF), 3)} em <i>t</i> = 4 e depois decai. Uma única fórmula cobre os três trechos de tempo.</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "Impulsos", sub: "a função delta",
    body: `
      <p class="lede">Uma martelada entrega um impulso finito em quase nenhum tempo. A martelada idealizada em <i>t</i> = <i>c</i> é a <b>função delta</b> δ(<i>t</i> − <i>c</i>): zero em todo lugar exceto em <i>c</i>, com área total 1.</p>
      <p>Ela é o limite de pulsos cada vez mais altos e estreitos de área 1, e sua transformada é o limite das transformadas deles:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>Uma massa com ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)}, em repouso, é atingida em <i>t</i> = π:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>Nada acontece até a pancada. Então a massa sai do repouso com velocidade 1, o tamanho do impulso, e oscila e se estabiliza. Ela sobe ao máximo em <i>t</i> = π + π/4, a ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}.</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "Uma pancada em t = π",
  },
  {
    kicker: '5.5', title: "Convolução", sub: "a resposta a qualquer entrada",
    body: `
      <p class="lede">A transformada de um produto não é o produto das transformadas, mas a transformada de uma <b>convolução</b> é:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>Para ${t(String.raw`y'' + 2y' + 2y = g(t)`)} a partir do repouso, ${t(String.raw`Y = H(s)G(s)`)} com a <b>função de transferência</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}. Sua inversa ${t(String.raw`h(t) = e^{-t}\sin t`)} é a resposta ao impulso de 5.4, e</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>Leia como uma soma de pancadas: a entrada em cada instante anterior τ é um pequeno impulso ${t(String.raw`g(\tau)\,d\tau`)}, e seu efeito no instante <i>t</i> é ${t(String.raw`h(t - \tau)`)} vezes ele.</p>
      <p>A folha de cima desliza a resposta invertida ${t(String.raw`h(t - \tau)`)} ao longo do pulso ${t(String.raw`g = u_1 - u_4`)}; a área vermelha do produto deles é <i>y</i>(<i>t</i>), traçada abaixo. Um único <i>h</i> dá a resposta a qualquer entrada.</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) vezes f(t) = e^(t/2): juntos e^(−(s − ½)t), decaindo quando s > ½.", facts: s => [['s', ff(sAt(s))], ["taxa de decaimento", ff(sAt(s) - M.A1)]] },
  area: { text: "A área sob ela de 0 a ∞. Seu valor é F(s).", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½): cada ponto é uma área da folha de cima.", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "Em s = ½ o integrando deixa de decair e a área é infinita. A transformada existe somente para s > ½.", facts: () => [['s', '½']] },
  sNow: { text: "O s atual, e a área como altura.", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "O termo do polo s = 2: coeficiente 1/3, crescendo.", facts: () => [["em t = 2", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "O termo do polo s = −1: coeficiente 2/3, decaindo.", facts: () => [["em t = 2", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "A soma deles, a solução: y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0.", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "O termo que decai (cinza) e o que cresce (azul) empilhados no t que se move.",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "O forçamento: 1 de t = 1 a t = 4, 0 fora disso.", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "A solução inteira, em uma única fórmula.", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "A resposta conforme o tempo passa: ela só começa quando o forçamento começa.", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "Uma massa com y″ + 2y′ + 2y = δ(t − π), em repouso.", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "O impulso em t = π, desenhado como uma seta porque não tem altura, só área: 1.", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "A resposta: zero, depois e^(−(t−π)) sin(t − π).", facts: () => [["pico em", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "O pulso de entrada g.", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ): a resposta ao impulso virada, com o início em τ = t.", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ). Sua área, ∫₀ᵗ h(t − τ)g(τ) dτ, é a resposta no instante t.", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "y = h ∗ g para cada t: a resposta ao pulso.", facts: () => [["máximo em", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "O t atual e sua área, como altura.", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
