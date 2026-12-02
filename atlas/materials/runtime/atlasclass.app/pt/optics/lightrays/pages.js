// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Luz e raios", sub: "velocidade, índice e o caminho da luz",
    body: `
      <p class="lede">A luz vai de A a B por muitos caminhos concebíveis, mas segue apenas um. Na fronteira entre o ar e o vidro, esse caminho se curva.</p>
      <p>Na figura, um caminho de teste vai de A no ar a B no vidro, cruzando a superfície num ponto que desliza para a frente e para trás. O gráfico abaixo soma o comprimento de cada trecho, ponderado por quão devagar a luz se move ali. O caminho que a luz realmente segue fica no fundo dessa curva.</p>
      <p>Este capítulo constrói a óptica geométrica a partir dessa única ideia. A luz se move a <i>c</i>/<i>n</i> num material; ela segue o caminho de menor tempo (princípio de Fermat); e daí saem a lei da reflexão, a lei de Snell, a reflexão interna total na fibra óptica e a separação da luz branca em cores por um prisma.</p>
      <p>Raios são linhas traçadas na direção em que a luz viaja. Eles descrevem bem a luz sempre que os objetos e aberturas que ela encontra são muito maiores que seu comprimento de onda, algumas centenas de nanômetros. Os Capítulos 5 a 7 tratam do modelo ondulatório, para quando não são.</p>
`,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "O caminho de menor tempo",
  },
  {
    kicker: '1.1', title: "A velocidade da luz e o índice de refração", sub: "mais lenta no vidro, com a mesma frequência",
    body: `
      <p class="lede">No vácuo, toda luz viaja a <i>c</i> = 299 792 458 m/s, exatamente (o metro é definido a partir dela desde 1983). Num material ela é mais lenta, por um fator chamado <b>índice de refração</b>:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>O ar tem <i>n</i> = 1.0003, perto o bastante de 1 para a maioria dos trabalhos; a água ${M.N_WATER}; o vidro comum cerca de ${n.toFixed(2)}; o diamante ${M.N_DIAMOND}. No vidro de índice ${n.toFixed(2)}, a luz se move a</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>Quando uma onda entra no vidro, sua <b>frequência não muda</b>: cada crista que chega à superfície gera uma crista dentro, então as cristas saem da superfície com a mesma frequência com que chegam. Cristas mais lentas no mesmo ritmo ficam mais próximas, então o comprimento de onda diminui pelo mesmo fator:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>A figura desenha isso em escala: a onda vermelha no ar e a azul no vidro sobem e descem juntas na superfície, e o vidro tem 1.5 dos seus comprimentos de onda no espaço de um no ar. A cor pertence à frequência, e por isso uma luz vermelha parece vermelha debaixo d’água.</p>
      <p>A luz que atravessa uma espessura <i>d</i> de vidro leva o mesmo tempo que levaria para atravessar <i>nd</i> de vácuo. Esse produto, o <b>caminho óptico</b> <i>nd</i>, é o que as próximas duas páginas minimizam.</p>
`,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "Uma onda entrando no vidro",
  },
  {
    kicker: '1.2', title: "O princípio de Fermat e a reflexão", sub: "o caminho mais curto passando por um espelho",
    body: `
      <p class="lede">O <b>princípio de Fermat</b> (1662): a luz viaja entre dois pontos pelo caminho que leva o menor tempo; mais precisamente, um caminho cujo tempo não muda, em primeira ordem, quando o caminho é perturbado.</p>
      <p>Tome uma fonte <i>A</i> e um olho <i>B</i> acima de um espelho. Num único material, o menor tempo é o menor comprimento. Na figura, um caminho de teste toca o espelho em <i>P</i>, e o gráfico abaixo traça seu comprimento enquanto <i>P</i> desliza. O mais curto tem ${M.FMIN.toFixed(2)} unidades, em <i>x</i> = ${f(M.FX, 0)}.</p>
      <p>O truque para encontrá-lo: refletir <i>A</i> no espelho. Todo caminho de <i>A</i> a <i>P</i> tem o mesmo comprimento do tracejado da imagem de <i>A</i> a <i>P</i>, então o caminho mais curto até <i>B</i> é a reta a partir da imagem, que cruza o espelho em</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>com <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y}) e <i>B</i> = (${M.FB.x}, ${M.FB.y}); e o caminho tem o comprimento dessa reta, √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)}.</p>
      <p>Uma reta faz ângulos iguais com o espelho dos dois lados, e daí a <b>lei da reflexão</b>: o ângulo de incidência é igual ao ângulo de reflexão, ambos medidos a partir da normal, com o raio incidente, a normal e o raio refletido num mesmo plano.</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Heron de Alexandria demonstrou essa propriedade de caminho mais curto dos espelhos no primeiro século. O mesmo truque da imagem é como um espelho plano forma uma imagem (Capítulo 2).</p>
`,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "O caminho mais curto passando por um espelho",
  },
  {
    kicker: '1.3', title: "A lei de Snell", sub: "o caminho de menor tempo através de uma fronteira",
    body: `
      <p class="lede">De <i>A</i> no ar a <i>B</i> no vidro, a linha reta não é o caminho mais rápido. Compensa ir um pouco mais longe no ar, onde a luz é mais rápida, e encurtar a distância no vidro, como um salva-vidas que corre pela praia antes de nadar.</p>
      <p>O tempo ao longo de um caminho é seu comprimento óptico dividido por <i>c</i>, então a luz minimiza <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i>. Igualar a zero sua derivada em relação a <i>x</i> dá (<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sen θ<sub>1</sub> e (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sen θ<sub>2</sub>, então</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Esta é a <b>lei de Snell</b>, encontrada por Ibn Sahl em Bagdá em 984 e de novo por Willebrord Snell em 1621. Na figura, o menor caminho óptico é ${M.SMIN.toFixed(2)} unidades, contra ${M.SSTRAIGHT.toFixed(2)} para a linha reta, e ele cruza em <i>x</i> = ${M.SX.toFixed(2)}, onde</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>A luz que entra num material mais lento (<i>n</i> maior) se desvia <b>para perto</b> da normal; ao sair dele, se afasta. Um raio que atinge o vidro a ${M.SNELL_EX.th1}° da normal continua a</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>Um pouco de luz também se reflete em toda fronteira, com θ<sub>r</sub> = θ<sub>1</sub>; cerca de 4% na incidência normal sobre o vidro (o Capítulo 7 dá as quantidades).</p>
`,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "A lei de Snell a partir do menor tempo",
  },
  {
    kicker: '1.4', title: "Reflexão interna total e fibra óptica", sub: "luz presa no vidro",
    body: `
      <p class="lede">Ao passar de um índice maior para um menor, a luz se afasta da normal. No <b>ângulo crítico</b> θ<sub>c</sub>, o raio refratado rasaria a superfície (θ<sub>2</sub> = 90°); além dele nenhuma luz sai, e a superfície a reflete toda.</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>Do vidro (${n.toFixed(2)}) para o ar, θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}; da água, ${deg(M.CRIT_WATER)}; do diamante, apenas ${deg(M.CRIT_DIAMOND)}, e por isso um diamante lapidado prende a luz e a devolve pelo topo. A reflexão interna total é mais completa que a de qualquer espelho metálico, que absorve alguns por cento.</p>
      <p>Uma <b>fibra óptica</b> é um núcleo de vidro dentro de uma casca de índice um pouco menor; aqui ${M.CORE} e ${M.CLAD}. A luz que atinge a parede do núcleo além de θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} fica no núcleo, reflexão após reflexão. A lei de Snell na face de entrada transforma isso num cone de luz que a fibra aceita, sua <b>abertura numérica</b>:</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>então a fibra recebe luz até θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° do seu eixo.</p>
      <p>Na figura, o ângulo de entrada varia de ${M.FIB.lo}° a ${M.FIB.hi}°. Dentro do cone, o raio é guiado ao longo da fibra; além de ${M.ACCEPT.toFixed(1)}°, ele atinge a parede abaixo do ângulo crítico e vaza para a casca. As fibras de longa distância levam infravermelho a 1550 nm, onde a sílica absorve menos, perdendo cerca de 0.2 dB por quilômetro: metade da luz sobrevive a cerca de 15 km.</p>
`,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "Luz guiada por uma fibra óptica",
  },
  {
    kicker: '1.5', title: "Dispersão e prismas", sub: "o índice depende da cor",
    body: `
      <p class="lede">O índice do vidro não é um único número: ele aumenta em direção ao azul. A lei de Snell então desvia cada cor de uma quantidade diferente, e a luz branca se abre num espectro. É a <b>dispersão</b>, que Newton estudou com prismas em 1666.</p>
      <p>Os fabricantes de vidro informam o índice em três linhas padrão: a linha F azul do hidrogênio (${M.LINES.F} nm), a linha d amarela do hélio (${M.LINES.d} nm) e a linha C vermelha do hidrogênio (${M.LINES.C} nm). Para o flint denso N-SF11 da figura, <i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}, <i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}, <i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)}. O <b>número de Abbe</b> mede o quão pouco um vidro dispersa:</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>O vidro crown N-BK7 tem <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)}, então separa as cores cerca de ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} vezes menos.</p>
      <p>Um prisma de ângulo de abertura <i>A</i> desvia um raio por um <b>desvio</b> δ. Ele é mínimo quando o raio atravessa o prisma simetricamente, e esse mínimo dá o índice diretamente:</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>Invertendo, o desvio mínimo deste prisma em luz amarela é δ<sub>min</sub> = 2 sen⁻¹(${M.ND.toFixed(4)} × sen 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}°.</p>
      <p>Com incidência de ${M.PR_EX}° neste prisma, o vermelho sai com desvio de ${deg(ex.dev)} e o azul de ${deg(exB.dev)}: um leque de ${deg(exB.dev - ex.dev)} de largura. As gotas de chuva fazem o mesmo com a água, e é assim que um arco-íris separa a luz do Sol.</p>
`,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "Um prisma separa a luz branca",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `Vidro de índice ${n.toFixed(2)}. A luz o atravessa a c/n, então ele comporta ${n.toFixed(2)} comprimentos de onda no espaço que, no vácuo, comporta um.`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `A onda no ar (n ≈ 1), desenhada a ${M.LAM0} nm. Suas cristas se movem para a direita a c.`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "A mesma onda no vidro: a mesma frequência, portanto a mesma cor, mas mais lenta, então suas cristas ficam mais próximas.", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "Um espelho plano ao longo da base do quadro. A luz de A chega a B passando por um ponto dele.", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "Um caminho de teste de A até P no espelho e até B. A luz segue o mais curto, onde os ângulos com a normal são iguais.", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["x de P", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "A imagem de A, tão abaixo do espelho quanto A está acima. O caminho de A a P tem o mesmo comprimento do caminho tracejado da imagem a P, então o caminho mais curto até B fica sobre a reta que parte da imagem.", facts: () => [["menor comprimento", M.FMIN.toFixed(2)], ["em x", f(M.FX, 0)]] },
  fPlot: { text: "O comprimento do caminho de A a P e a B, contra a posição de P. O ponto é o caminho atual; o ponto azul é o mínimo, o que a luz segue.", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `Vidro de índice ${M.N2.toFixed(2)}, abaixo da superfície. A luz é mais lenta aqui, então cada unidade de caminho conta ${M.N2.toFixed(2)} vezes.`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "Um caminho de teste de A no ar até P na superfície e até B no vidro. A luz segue o de menor tempo: o menor caminho óptico n₁·AP + n₂·PB.", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["x de P", f(x, 2)], ["caminho óptico", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "A normal em P, com os ângulos medidos a partir dela. No menor caminho, n₁ sen θ₁ é igual a n₂ sen θ₂.", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sen θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sen θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "O caminho óptico contra o ponto em que o caminho cruza a superfície. O mínimo, em azul, é o caminho que a luz segue.", facts: () => [["mínimo em x", M.SX.toFixed(2)], ["caminho óptico", M.SMIN.toFixed(3)], ["linha reta", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `O núcleo, índice ${M.CORE}. A luz viaja por ele por reflexão interna total na sua parede.`, facts: () => [['n₁', `${M.CORE}`], ["ângulo crítico", deg(M.CRIT_FIBER)]] },
  fClad: { text: `A casca, índice ${M.CLAD}, um pouco menor que o do núcleo, para que a parede do núcleo reflita totalmente além do ângulo crítico.`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "O cone de aceitação: a luz que entra na face de extremidade dentro deste ângulo com o eixo é guiada; além dele, ela vaza.", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "O raio no ar, atingindo o centro da face de extremidade com ângulo θ em relação ao eixo.", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "O raio dentro do núcleo. Ele atinge a parede a 90° menos seu ângulo com o eixo; além do ângulo crítico, é totalmente refletido.", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["ângulo com o eixo", deg(M.insideOf(a))], ["na parede", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "não: vaza"]]; }) },
  prism: { text: `Um prisma equilátero de vidro flint denso (Schott N-SF11), com abertura de ${M.APEX}°.`, facts: () => [["n_C (vermelho)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F (azul)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "Luz branca: todos os comprimentos de onda visíveis juntos, atingindo a face esquerda.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "Luz vermelha (656 nm). O índice do vidro é o menor para ela, então ela é a menos desviada.", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "Luz azul (486 nm). O índice é maior, então ela é mais desviada.", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "A normal à face por onde a luz entra, e o ângulo de incidência medido a partir dela.", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
