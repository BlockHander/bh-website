// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Força e aceleração", sub: "ΣF = ma, em quaisquer coordenadas",
    body: `
      <p class="lede">A cinética pergunta o que faz uma partícula acelerar. A segunda lei de Newton responde em uma linha: a soma vetorial das forças sobre uma partícula é igual à sua massa vezes sua aceleração.</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>Ela vale em um <b>referencial inercial</b>: um que não acelera nem gira. Para máquinas e veículos no solo, um referencial fixo à Terra é uma boa aproximação.</p>
      <p>Todo problema deste capítulo começa com dois desenhos. O <b>diagrama de corpo livre</b> isola a partícula e desenha todas as forças que atuam sobre ela: seu peso e uma força em cada ponto em que algo a toca. O <b>diagrama cinético</b> ao lado desenha apenas <i>m</i><b>a</b>. A lei diz que os dois são iguais como vetores, então suas componentes são iguais em qualquer direção que você escolher.</p>
      <p>O caixote na rampa tem três forças atuando sobre ele, nenhuma delas ao longo de sua aceleração, e mesmo assim elas somam exatamente <i>m</i><b>a</b> plano abaixo. Escolher as coordenadas que tornam essa soma fácil (ao longo e transversalmente a um plano, ao longo da curva e em direção ao seu centro, para fora a partir de um pivô) é boa parte da habilidade.</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "Diagrama de corpo livre = diagrama cinético",
  },
  {
    kicker: '2.1', title: "Equações de movimento", sub: "duas componentes, duas equações",
    body: `
      <p class="lede">Em coordenadas retangulares, a lei vetorial se torna três leis escalares, ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}, uma para cada direção. Onde a partícula não pode se mover em uma direção, sua aceleração ali é nula, e essa equação serve para achar uma força desconhecida.</p>
      <p>Um caixote de ${M.PULL.m} kg é puxado por uma corda com ${M.PULL.P} N a ${M.PULL.deg}° acima da horizontal sobre um piso com μ<sub>k</sub> = ${M.PULL.mu}. Ele não pode sair do piso, então <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>A parte vertical da tração sustenta ${g(M.PY)} N do peso, de modo que o piso empurra menos, e o atrito cinético, ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}, é menor do que seria para uma tração horizontal. Ao longo do piso,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>A ordem importa: o atrito depende de <i>N</i>, que veio da outra equação. O peso é <i>mg</i> (<i>g</i> = ${M.G} m/s²) e é uma força em newtons; a massa, em quilogramas, fica do lado de <i>m</i><b>a</b>.</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "Um caixote puxado a 30°",
  },
  {
    kicker: '2.2', title: "Eixos inclinados: a rampa", sub: "ao longo do plano e perpendicular a ele",
    body: `
      <p class="lede">Em um plano inclinado, o caixote só pode se mover ao longo dele, então tome <i>x</i> plano abaixo e <i>y</i> para fora dele. Assim <i>a<sub>y</sub></i> = 0 e toda a aceleração está em <i>x</i>. Só o peso precisa ser decomposto: <i>mg</i> sen θ ao longo do plano e <i>mg</i> cos θ contra ele.</p>
      <p>Um caixote de ${M.INC.m} kg é solto em uma rampa de ${M.INC.deg}° com μ<sub>k</sub> = ${M.INC.mu}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>A massa se cancela: qualquer caixote do mesmo material desliza do mesmo jeito. Com <i>a</i> constante, depois de ${M.INC.d} m de plano ele está a ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}, ${g(M.T2, 2)} s após ser solto.</p>
      <p>Se ele chega a começar a se mover é uma questão de atrito estático: ele pode segurar o caixote até μ<sub>s</sub><i>N</i>, então o caixote fica parado enquanto μ<sub>s</sub> ≥ tan θ. Em uma rampa de ${M.INC.deg}°, isso significa qualquer μ<sub>s</sub> de ${g(M.MU_TIP, 3)} ou mais. Depois que desliza, o atrito cinético assume, e geralmente é menor.</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "Eixos paralelo e perpendicular ao plano",
  },
  {
    kicker: '2.3', title: "Partículas conectadas", sub: "um diagrama de corpo livre para cada",
    body: `
      <p class="lede">Corpos ligados por um cabo ou uma barra têm, cada um, seu próprio diagrama de corpo livre. O cabo puxa cada um com a mesma tração <i>T</i> (se for leve e a polia não tiver atrito), e a cinemática do cabo (Capítulo 1.7) relaciona suas acelerações.</p>
      <p>O bloco A (${M.PAIR.mA} kg) está sobre uma mesa com μ<sub>k</sub> = ${M.PAIR.mu}; um cabo que passa por uma polia na borda sustenta o bloco B (${M.PAIR.mB} kg). B cai com a mesma <i>a</i> com que A desliza:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>Somar as duas equações elimina <i>T</i>:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>e qualquer uma delas dá ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}. A tração é menor que o peso de B (${g(M.PAIR.mB * M.G, 2)} N), senão B não aceleraria para baixo; e maior que o atrito em A (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N), senão A não aceleraria.</p>
      <p>Tratar os dois blocos como um só sistema dá a mesma <i>a</i> em uma linha, porque a tração é interna a ele; mas a própria tração exige um dos diagramas separados.</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "Um cabo, dois diagramas de corpo livre",
  },
  {
    kicker: '2.4', title: "Forças que variam", sub: "arrasto e velocidade terminal",
    body: `
      <p class="lede">Quando a força depende do movimento, ΣF = <i>ma</i> se torna uma equação diferencial. O arrasto do ar em velocidades cotidianas cresce com o quadrado da velocidade, ${tex.inline(String.raw`F_D = cv^2`)}. Para um corpo em queda, com <i>v</i> para baixo,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>A aceleração diminui conforme a velocidade cresce e chega a zero na <b>velocidade terminal</b>, em que o arrasto equilibra o peso:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>para um paraquedista de ${M.DRAG.m} kg caindo de barriga para baixo (<i>c</i> = ${M.DRAG.c} kg/m, cerca de 194 km/h). Separando as variáveis e integrando a partir do repouso, obtém-se</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>A velocidade nunca chega exatamente a <i>v<sub>t</sub></i>, mas fica a menos de 5% dela após ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)}. Sem arrasto, a mesma queda estaria a ${g(M.G * M.T95, 0)} m/s nesse instante.</p>
      <p>O mesmo método serve para uma força de mola −<i>kx</i> (use <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>) ou para um empuxo que varia com o tempo: escreva a força como função daquilo de que ela depende e então integre.</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "O arrasto cresce até igualar o peso",
  },
  {
    kicker: '2.5', title: "Normal e tangencial: a curva com superelevação", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">Ao longo da trajetória e transversalmente a ela, a lei fica ${tex.inline(String.raw`\sum F_t = m\dot v`)} e ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}. Uma partícula em uma curva precisa de uma força resultante em direção ao centro de curvatura; algo precisa fornecê-la.</p>
      <p>Em uma estrada com superelevação de θ = ${M.BANK.deg}° em uma curva de raio ${M.BANK.R} m, a força normal se inclina para dentro e pode fornecê-la sozinha. Sem atrito, as equações vertical e para o centro dão</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Essa é a <b>velocidade de projeto</b>, cerca de ${g(M.V_DESIGN * 3.6, 0)} km/h. Mais rápido, e o atrito precisa apontar plano abaixo para ajudar a puxar o carro na curva; mais devagar, e ele aponta plano acima para impedir que o carro deslize para dentro. Com μ<sub>s</sub> = ${M.BANK.mu}, o atrito no limite dá a faixa de velocidades seguras:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Na figura, a velocidade sobe de 8 a 30 m/s e volta. Veja a seta de atrito diminuir até zero em ${g(M.V_DESIGN, 1)} m/s e inverter de sentido. Acima de ${g(M.V_MAX, 1)} m/s, nenhum atrito basta, e o carro desliza para cima e para fora.</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "Uma curva com superelevação, vista por trás",
  },
  {
    kicker: '2.6', title: "Coordenadas polares", sub: "o braço só pode empurrar lateralmente",
    body: `
      <p class="lede">Com as componentes polares do Capítulo 1.6, a lei se torna</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>Um colar de ${M.COL.m} kg pode deslizar sem atrito em um braço que gira a uma taxa constante de ${M.COL.w} rad/s em um plano horizontal. O braço pode empurrar o colar lateralmente, mas não ao longo de si mesmo, então ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>Solto em <i>r</i>₀ = ${M.COL.r0} m, o colar é lançado para fora sem que nada o empurre para fora: do ponto de vista do braço giratório parece que sim, mas, visto do solo, ele apenas tenta seguir em linha reta. Após ${M.COL.t} s ele está a ${g(M.R6, 4)} m, afastando-se a ${g(M.RD6, 3)} m/s, e o braço precisa empurrá-lo lateralmente com</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>tudo isso é o termo de Coriolis, já que θ̈ = 0. A força cresce conforme o colar se afasta mais rápido, e ele sai da extremidade de um braço de 1 m após ${g(M.T_OFF, 3)} s.</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "Um colar em um braço giratório, visto de cima",
  },
  {
    kicker: '2.7', title: "Movimento sob força central", sub: "órbitas",
    body: `
      <p class="lede">Quando a única força aponta para um centro fixo, como a gravidade para um satélite, ${tex.inline(String.raw`F_\theta = 0`)}, e a equação em θ integra a ${tex.inline(String.raw`r^2\dot\theta = h`)}, uma constante: a reta até o satélite varre áreas iguais em tempos iguais. O satélite é mais rápido no ponto mais próximo da Terra.</p>
      <p>Para uma órbita circular de raio <i>r</i>, a gravidade é toda a força normal:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} para a Terra. A ${M.ORB.h / 1000} km de altitude, <i>r</i> = ${M.R7 / 1000} km e</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>aproximadamente a órbita da Estação Espacial Internacional. A gravidade ali ainda é ${g(M.G7, 2)} m/s², quase 90% do seu valor no solo; a tripulação flutua porque ela e a estação caem juntas.</p>
      <p>Um lançamento mais rápido da mesma altura dá uma elipse com a Terra em um foco, como na figura; em ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} a trajetória se abre em uma parábola e o satélite escapa.</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "A gravidade sempre aponta para o centro",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `Uma rampa de ${M.INC.deg}° com coeficiente de atrito cinético ${M.INC.mu}.`, facts: () => [["tg θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `Um caixote de ${M.INC.m} kg deslizando rampa abaixo.`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "Seu diagrama de corpo livre: o peso, a força normal da rampa e o atrito. Desenhado no caixote, em uma só escala.", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "O diagrama cinético: uma seta, ma, plano abaixo. As três forças somam exatamente isso.", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `Um caixote de ${M.PULL.m} kg em um piso áspero.`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "A tração da corda e suas duas componentes.", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sen 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "Peso para baixo, força normal para cima. A parte vertical da tração faz o piso suportar menos que o peso total.", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "Atrito cinético, μk N, contra o movimento.", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "A aceleração: a força resultante para a frente dividida pela massa.", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `Uma rampa de ${M.INC.deg}°, μk = ${M.INC.mu}.`, facts: () => [] },
  iCrate: { text: `Um caixote de ${M.INC.m} kg, solto a partir do repouso.`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "O peso decomposto nos eixos inclinados: plano abaixo e contra o plano.", facts: () => [["mg sen θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "A força normal equilibra mg cos θ; o atrito é μk vezes ela, plano acima.", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "A aceleração, plano abaixo. A velocidade cresce ao longo dele com essa taxa.", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`v após ${M.INC.d} m`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "Uma polia leve e sem atrito: ela muda a direção do cabo, não sua tração.", facts: () => [] },
  cA: { text: `Bloco A, ${M.PAIR.mA} kg: tração para a frente, atrito para trás.`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `Bloco B, ${M.PAIR.mB} kg: seu peso para baixo, a tração para cima.`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "Um cabo, uma tração, puxando cada bloco em direção à polia.", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "As forças que não são a tração: o peso de B e o atrito da mesa sobre A.", facts: () => [] },
  cAcc: { text: "A e B têm o mesmo módulo de aceleração, definido pelo cabo.", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `Um paraquedista de ${M.DRAG.m} kg, de barriga para baixo.`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "O peso permanece o mesmo; o arrasto cresce com v².", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "A força resultante dividida pela massa: g no início, depois cada vez menos.", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "A velocidade sobe em direção a v_t e se estabiliza.", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["95% após", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `Uma estrada com superelevação de ${M.BANK.deg}°, curvando com raio ${M.BANK.R} m.`, facts: () => [["velocidade de projeto", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "Um carro visto por trás, entrando na página.", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "Peso, força normal e atrito (por quilograma). O atrito é nulo na velocidade de projeto e muda de lado ali.", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "descendo o plano" : F < -1e-3 ? "subindo o plano" : ''}`]]; } },
  kAcc: { text: "v²/R, horizontal, em direção ao centro da curva. Não ao longo do plano.", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `Um braço girando a ${M.COL.w} rad/s em um plano horizontal.`, facts: () => [] },
  rCollar: { text: `Um colar de ${M.COL.m} kg, solto a ${M.COL.r0} m do pivô.`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "A força do braço sobre o colar, F_θ = 2mṙθ̇: ela cresce conforme o colar se afasta mais rápido.", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "A velocidade do colar: para fora ao longo do braço e girando junto com ele.", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "A Terra. GM = 3.986 × 10¹⁴ m³/s².", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "Uma órbita elíptica e, para comparação, uma circular (tênue).", facts: () => [["excentricidade (desenhada)", g(M.E7, 3)]] },
  oSat: { text: "O satélite. Perto da Terra ele é mais rápido, longe é mais lento.", facts: () => [["circular, 400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "A gravidade, a única força: em direção ao centro da Terra, mais fraca como 1/r².", facts: () => [["g a 400 km", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
