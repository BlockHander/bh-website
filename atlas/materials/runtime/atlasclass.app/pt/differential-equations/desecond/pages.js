// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Equações lineares de segunda ordem", sub: "molas e a equação característica",
    body: `
      <p class="lede">Uma massa em uma mola obedece a uma equação com uma derivada segunda: a aceleração depende da posição e da velocidade. As equações lineares de segunda ordem com coeficientes constantes descrevem molas, circuitos, pêndulos que oscilam pouco e prédios em um terremoto.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Todas podem ser resolvidas do mesmo jeito: chute ${t("y = e^{rt}")}, e a equação vira uma quadrática em <i>r</i>. Suas raízes, reais, complexas ou repetidas, decidem se a massa volta rastejando ao repouso ou passa por ele oscilando.</p>
      <p>O bloco vermelho pende de uma mola com <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m e um pouco de amortecimento, <i>c</i> = ${M.CS} N·s/m. Puxado 1 m para cima e solto, ele desenha a própria posição contra o tempo no papel ao lado.</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "Uma mola amortecida desenhando y(t)",
  },
  {
    kicker: '3.1', title: "A equação massa-mola", sub: "A lei de Newton com duas forças",
    body: `
      <p class="lede">Meça <i>y</i> a partir da posição de repouso. Duas forças atuam além das que se equilibram.</p>
      <ul>
        <li>A <b>mola</b> puxa de volta em proporção ao alongamento: −<i>ky</i> (lei de Hooke). Seta azul.</li>
        <li>O <b>amortecedor</b> (ar, atrito, um amortecedor hidráulico) resiste ao movimento: −<i>cy</i>′. Seta cinza.</li>
      </ul>
      <p>A segunda lei de Newton, <i>my</i>″ = −<i>ky</i> − <i>cy</i>′, se reorganiza em</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Ela é <b>linear</b> (<i>y</i> e suas derivadas aparecem na primeira potência) e <b>homogênea</b> (o lado direito é 0). Precisa de duas condições iniciais, a posição inicial e a velocidade inicial: aqui <i>y</i>(0) = 1, <i>y</i>′(0) = 0.</p>
      <p>Sem amortecimento, a massa oscilaria a ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s, um período de ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s. O amortecimento aqui retarda levemente a oscilação, para ${f(M.SPRING.w, 3)} rad/s, e a reduz por ${t('e^{-t/4}')}.</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "A equação característica", sub: "duas raízes reais",
    body: `
      <p class="lede">Tente ${t("y = e^{rt}")} em ${t(String.raw`ay'' + by' + cy = 0`)}. Cada derivada traz um <i>r</i>, e ${t('e^{rt}')} nunca é zero, então</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>Para ${t(String.raw`y'' + 5y' + 6y = 0`)} isso é ${t(String.raw`(r + 2)(r + 3) = 0`)}: <i>r</i> = −2 e −3. As duas exponenciais são soluções, e toda combinação delas também:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>Ajuste as condições iniciais: ${t(String.raw`c_1 + c_2 = 1`)} e ${t(String.raw`-2c_1 - 3c_2 = 0`)} dão ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}.</p>
      <p>A figura empilha os dois termos a cada instante: ${t('3e^{-2t}')} em azul mais ${t('-2e^{-3t}')} em cinza é a solução vermelha. O termo mais rápido morre primeiro, então para <i>t</i> grande, ${t(String.raw`y \approx 3e^{-2t}`)}: a raiz mais próxima de zero define quão devagar a solução se estabiliza.</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "Raízes complexas", sub: "decaimento vezes oscilação",
    body: `
      <p class="lede">Para ${t(String.raw`y'' + 2y' + 5y = 0`)}, a equação característica ${t(String.raw`r^2 + 2r + 5 = 0`)} tem raízes ${t(String.raw`r = -1 \pm 2i`)}.</p>
      <p>A fórmula de Euler ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} transforma ${t(String.raw`e^{(-1 + 2i)t}`)} em ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)}, e suas partes real e imaginária são, cada uma, soluções reais. Para raízes ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>De <i>y</i>(0) = 1 e <i>y</i>′(0) = 0: ${t("c_1 = 1")} e ${t(String.raw`-c_1 + 2c_2 = 0`)}, então ${t(String.raw`c_2 = \tfrac12`)}.</p>
      <p>A parte real λ = −1 define o <b>envelope</b> (azul), ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)}, dentro do qual as oscilações encolhem. A parte imaginária μ = 2 define a <b>quase-frequência</b>: a solução toca o envelope a cada ${t(String.raw`2\pi/\mu = \pi`)}.</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "Raízes repetidas", sub: "a segunda solução ganha um fator t",
    body: `
      <p class="lede">Para ${t(String.raw`y'' + 4y' + 4y = 0`)}, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}: uma raiz, <i>r</i> = −2, duas vezes. Ela dá apenas uma exponencial, ${t('e^{-2t}')}, e uma equação de segunda ordem precisa de duas soluções independentes.</p>
      <p>A segunda é ${t('te^{-2t}')}. Verifique: com ${t("y = te^{-2t}")},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(O método que a encontra, a <b>redução de ordem</b>, tenta ${t(String.raw`y = v(t)e^{-2t}`)} e encontra ${t(String.raw`v'' = 0`)}.) Então</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>Com <i>y</i>(0) = 1, <i>y</i>′(0) = 0, ${t(String.raw`y = (1 + 2t)e^{-2t}`)}. As curvas vermelhas começam todas em 1 com inclinações diferentes; o fator <i>t</i> permite que uma solução suba ou cruze o zero uma vez, mas nunca oscile.</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2, duas vezes",
  },
  {
    kicker: '3.5', title: "Superposição e o wronskiano", sub: "duas soluções geram todas",
    body: `
      <p class="lede">Se ${t('y_1')} e ${t('y_2')} resolvem uma equação linear homogênea, ${t(String.raw`c_1y_1 + c_2y_2`)} também resolve: o <b>princípio da superposição</b>.</p>
      <p>Elas dão todas as soluções, um <b>conjunto fundamental</b>, exatamente quando seu <b>wronskiano</b> não é zero:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>Essa é a condição para resolver ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} para quaisquer valores iniciais. Pelo teorema de Abel, <i>W</i> ou nunca é zero ou é sempre zero em um intervalo.</p>
      <p>Para ${t(String.raw`y'' + 4y = 0`)}, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}. Toda solução é ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)}, e é uma única onda:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>Por exemplo ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, com ${t(String.raw`\tan\delta = \tfrac43`)}, δ ≈ ${f(M.EX5_D, 3)}. Na figura (${t('c_1')}, ${t('c_2')}) percorre uma elipse; a onda vermelha mantém sua frequência, e só sua altura <i>R</i> e seu deslocamento δ mudam.</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "Amortecimento", sub: "subamortecido, crítico e superamortecido",
    body: `
      <p class="lede">Para ${t(String.raw`my'' + cy' + ky = 0`)} as raízes são ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)}, e o sinal de ${t(String.raw`c^2 - 4mk`)} classifica o movimento.</p>
      <p>Três massas, cada uma com <i>m</i> = 1 e <i>k</i> = 4, são puxadas 1 para cima e soltas. O amortecimento crítico é ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}.</p>
      <table class="data">
        <tr><th><i>c</i></th><th>raízes</th><th>movimento</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>subamortecido: ultrapassa, oscila</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, duas vezes</td><td>amortecimento crítico</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>superamortecido: não ultrapassa, lento</td></tr>
      </table>
      <p>O amortecimento crítico volta mais rápido sem ultrapassar. Mais amortecimento é mais lento, não mais rápido: a massa superamortecida é retida pela sua raiz mais próxima de zero, ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}, contra −2 da crítica. É por isso que os amortecedores de carro são ajustados perto do crítico.</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "Subamortecido, crítico e superamortecido",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `Uma massa de ${M.MS} kg em uma mola de rigidez ${M.KS} N/m, com amortecimento leve. Para cima é positivo; 0 é onde ela fica pendurada em repouso.`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "Sua posição contra o tempo: uma oscilação que diminui.", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "Lei de Hooke: a mola empurra de volta para o repouso com −ky, maior quanto mais longe a massa está do repouso.", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "O amortecimento se opõe à velocidade com −cy′: zero no alto e no fundo de cada oscilação, máximo ao passar pelo repouso.", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "O termo de r = −2. Ele decai por um fator e a cada meia unidade de tempo.", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "O termo de r = −3: negativo, e some mais rápido.", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "A soma deles, a solução com y(0) = 1 e y′(0) = 0. Ela começa plana, porque 3(−2) + (−2)(−3) = 0.", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "No instante que se move: a barra azul é 3e^(−2t), a barra cinza −2e^(−3t) sobre ela, e o ponto vermelho a soma delas.",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t), definido pela parte real das raízes. A solução fica entre elas.", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "A solução inteira e^(−t)(cos 2t + ½ sin 2t).", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "A solução, desenhada conforme o tempo passa.", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "Onde a solução toca o envelope, separados por π: o quase-período 2π/μ.", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "As duas soluções de base para a raiz repetida −2.", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "A solução com y(0) = 1, y′(0) = 0.", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "Soluções que começam em 1 com inclinação b − 2. Um b grande o bastante faz a massa subir antes de se estabilizar; um negativo faz cruzar 0 uma vez.",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t resolve y″ + 4y = 0: sua derivada segunda é −4 cos 2t.", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t também a resolve, e não é múltiplo de cos 2t.", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ cos 2t + c₂ sin 2t para c₁ e c₂ que se movem: sempre uma onda de período π.",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "As retas ±R, R = √(c₁² + c₂²): a altura da onda.", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16. Ultrapassa e oscila a ${ff(U.w, 3)} rad/s dentro de e^(−t/2).`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk. Volta o mais rápido possível sem ultrapassar: y = (1 + 2t)e^(−2t).`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16. Duas raízes reais; a mais lenta, ${ff(O.roots[0][0], 3)}, faz a massa voltar rastejando.`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
