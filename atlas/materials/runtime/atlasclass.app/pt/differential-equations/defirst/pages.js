// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Equações de primeira ordem", sub: "uma taxa que depende de onde você está",
    body: `
      <p class="lede">Uma equação diferencial diz como uma quantidade muda, em função da própria quantidade. Resolvê-la significa encontrar todas as funções que mudam desse jeito.</p>
      <p>A figura é uma bola caindo no ar. A gravidade a acelera; a resistência do ar, que cresce com a velocidade, a freia:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>Cada segmento curto tem a inclinação que a equação dá naquele ponto. Uma bola solta do repouso, ou lançada para baixo a ${M.COVER_V0[1]} m/s, acelera; uma lançada a ${M.COVER_V0[2]} ou ${M.COVER_V0[3]} m/s desacelera. Todas se aproximam de ${M.VT} m/s, e dá para ver isso antes de resolver qualquer coisa.</p>
      <p>Este capítulo resolve as equações de primeira ordem que podem ser resolvidas à mão (separáveis, lineares e exatas), pergunta quando uma solução existe e é a única, e calcula numericamente as que não podem ser resolvidas.</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Velocidades de quatro partidas",
  },
  {
    kicker: '1.1', title: "Equações diferenciais e suas soluções", sub: "ordem, linearidade e o valor inicial",
    body: `
      <p class="lede">A segunda lei de Newton transforma uma frase sobre forças em uma equação sobre uma taxa. A bola tem massa ${M.MASS} kg, seu peso é <i>mg</i> = ${f(M.MASS * M.G, 0)} N para baixo, e o ar empurra de volta com γ<i>v</i>, onde γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>As equações são classificadas por algumas perguntas.</p>
      <ul>
        <li><b>Ordinária ou parcial?</b> Uma variável independente (aqui <i>t</i>) dá uma equação diferencial ordinária (EDO). Várias, como na equação do calor ${t(String.raw`u_t = u_{xx}`)}, dão uma parcial (EDP).</li>
        <li><b>Ordem:</b> a maior derivada que aparece. Esta é de primeira ordem; ${t(String.raw`my'' + ky = 0`)} é de segunda ordem.</li>
        <li><b>Linear?</b> Linear quando a incógnita e suas derivadas aparecem apenas na primeira potência, multiplicadas por funções somente de <i>t</i>. ${t(String.raw`y' = y^2`)} e ${t(String.raw`y'' + \sin y = 0`)} são não lineares.</li>
      </ul>
      <p>Uma <b>solução</b> é uma função que torna a equação verdadeira em um intervalo. Verifique ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}: sua derivada é ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)}, e ${t(String.raw`${M.G} - ${M.KF}v`)} é igual. Uma <b>condição inicial</b>, aqui <i>v</i>(0) = 0, escolhe uma solução da família. Depois de ${M.T_CHECK} s a bola está a ${f(M.V_CHECK)} m/s.</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "Equações separáveis", sub: "todo y de um lado, todo x do outro",
    body: `
      <p class="lede">Quando o lado direito é uma função de <i>x</i> vezes uma função de <i>y</i>, passe todos os <i>y</i> para um lado e integre os dois.</p>
      <p>Tome ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)}:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>A resposta é <b>implícita</b>: uma equação entre <i>x</i> e <i>y</i>, não uma fórmula para <i>y</i>. Suas curvas são círculos, e o campo mostra por quê: cada segmento é perpendicular à reta que vai da origem.</p>
      <p>Uma solução precisa ser uma função, então um círculo contém duas delas. Passando por (0, ${M.R_SEP}) a solução é a metade superior, ${t(String.raw`y = \sqrt{4 - x^2}`)}, e ela existe apenas em −2 &lt; <i>x</i> &lt; 2. Em (±2, 0) a inclinação −<i>x</i>/<i>y</i> explode e a solução termina.</p>
      <p>Dividir por um fator de <i>y</i> pode perder soluções: em ${t(String.raw`y' = 2xy`)} a constante <i>y</i> = 0 é uma solução que ${t(String.raw`\int dy/y`)} deixa de fora. Verifique separadamente os zeros do fator em <i>y</i>.</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "Equações lineares", sub: "o fator integrante",
    body: `
      <p class="lede">Uma equação linear de primeira ordem pode ser escrita como ${t(String.raw`y' + p(t)\,y = g(t)`)}. Multiplique-a por ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} e o lado esquerdo vira a derivada de um único produto.</p>
      <p>Tome ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)}. Aqui <i>p</i> = ½, então ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>A segunda linha é a regra do produto ao contrário; esse é todo o truque. Uma integração dá então todas as soluções, com uma única constante <i>C</i>.</p>
      <p>A condição inicial <i>y</i>(0) = ${M.LIN_Y0} dá ${t(String.raw`\tfrac35 + C = 1`)}, então <i>C</i> = ${f(M.LIN_C0, 1)}. Seja qual for <i>C</i>, ${t(String.raw`Ce^{-t/2}`)} se extingue, e toda solução se aproxima da curva azul ${t(String.raw`\tfrac35 e^{t/3}`)}.</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "Equações exatas", sub: "soluções como curvas de nível",
    body: `
      <p class="lede">Escreva a equação como ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}. Se existe uma função ψ com ${t(String.raw`\psi_x = M`)} e ${t(String.raw`\psi_y = N`)}, a equação diz ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)}, então as soluções são as curvas de nível ψ = <i>C</i>.</p>
      <p>Tal ψ existe exatamente quando ${t(String.raw`M_y = N_x`)} (em um retângulo onde ambas são contínuas). Para</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} e ${t(String.raw`N_x = 2x`)}: exata. Integre <i>M</i> em <i>x</i>: ${t(String.raw`\psi = x^2y + 3x + h(y)`)}. Então ${t(String.raw`\psi_y = x^2 + h'(y)`)} deve ser ${t(String.raw`x^2 - 1`)}, logo <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>Passando por (2, 1): ψ = 4 + 6 − 1 = ${M.EX_C0}. Essa solução vale apenas para <i>x</i> &gt; 1, pois a fórmula falha em <i>x</i> = ±1, onde <i>N</i> = 0.</p>
      <p>Quando ${t(String.raw`M_y \ne N_x`)}, um fator integrante só em <i>x</i> ou só em <i>y</i> às vezes pode tornar a equação exata.</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "Existência e unicidade", sub: "quando há exatamente uma solução",
    body: `
      <p class="lede">Um problema de valor inicial ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} tem exatamente uma solução perto de ${t('t_0')} se <i>f</i> e ${t(String.raw`\partial f/\partial y`)} são contínuas em um retângulo em torno de ${t(String.raw`(t_0, y_0)`)}.</p>
      <p>O teorema promete uma solução apenas em algum intervalo: ${t(String.raw`y' = y^2,\ y(0) = 1`)} tem a solução ${t(String.raw`1/(1 - t)`)}, que explode em <i>t</i> = 1, embora ${t('y^2')} seja tão suave quanto possível. Para uma equação linear a notícia é melhor: se <i>p</i> e <i>g</i> são contínuas em um intervalo, a solução existe em todo ele.</p>
      <p>Quando as condições falham, a unicidade pode falhar. Para</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} não está definida em <i>y</i> = 0. Tanto <i>y</i> = 0 quanto <i>y</i> = <i>t</i>³ a resolvem: ${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}. O mesmo vale para toda curva que fica em 0 até algum <i>t</i> = <i>a</i> e depois segue ${t(String.raw`(t - a)^3`)}: infinitas soluções por um único ponto.</p>
      <p>A unicidade tem uma imagem: onde ela vale, duas curvas solução nunca se cruzam nem se tocam.</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "Infinitas soluções por (0, 0)",
  },
  {
    kicker: '1.6', title: "Métodos numéricos", sub: "Euler, Euler aprimorado e Runge–Kutta",
    body: `
      <p class="lede">A maioria das equações não tem fórmula para a solução. Um método numérico avança ao longo dela, em passos de tamanho <i>h</i>.</p>
      <p><b>Euler</b> segue a inclinação no início de cada passo: ${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}. O <b>Euler aprimorado</b> (Heun) também toma a inclinação onde Euler pousaria e faz a média das duas. O <b>RK4</b> faz a média de quatro inclinações, com pesos 1, 2, 2, 1.</p>
      <p>Em ${t(String.raw`y' = y,\ y(0) = 1`)}, cada passo multiplica <i>y</i> por um fator fixo, que coincide com os primeiros termos de ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)}. Quatro passos de <i>h</i> = ${M.NUM_H} chegam a <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("Euler", M.EULER)}${row("Aprimorado", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>O valor verdadeiro é <i>e</i> ≈ ${f(M.EXACT_1, 5)}. Os erros são ${f(M.ERR.euler, 4)}, ${f(M.ERR.heun, 4)} e ${f(M.ERR.rk4, 6)}. Reduzir <i>h</i> à metade reduz à metade o erro de Euler (ordem 1), divide por quatro o de Heun (ordem 2) e divide por cerca de 16 o do RK4 (ordem 4).</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "Três métodos, h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `Em cada ponto (t, v), um segmento de inclinação ${M.G} − ${M.KF}v. Abaixo de ${M.VT} m/s eles sobem, acima eles descem, e sobre a própria reta eles são horizontais.`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["horizontal em", `v = ${M.VT}`]] },
  coverSols: { text: "Quatro velocidades iniciais, cada solução seguindo os segmentos. Elas nunca se cruzam, e todas se aproximam da mesma velocidade.",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`de ${v0} m/s`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `A solução constante v = ${M.VT}: aí dv/dt = 0, então uma bola caindo exatamente com essa velocidade a mantém.`,
    facts: () => [["velocidade terminal", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `Uma bola de ${M.MASS} kg. O ar empurra de volta em proporção à velocidade, γv com γ = ${M.GAMMA} kg/s.`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "A gravidade puxa com mg, o mesmo em qualquer velocidade.", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "A resistência do ar, γv, aponta para cima e cresce à medida que a bola acelera.", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "O que sobra, mg − γv, acelera a bola. Esse valor diminui até zero conforme o arrasto alcança o peso.",
    facts: s => { const { v } = fallAt(s); return [["força resultante", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `A solução a partir do repouso: v = ${M.VT}(1 − e^(−${M.KF}t)).`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "A inclinação da curva de velocidade é a aceleração, e a equação a fornece só a partir da velocidade.",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `O peso e o arrasto se equilibram quando γv = mg, em v = ${M.VT} m/s.`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "Cada segmento de −x/y é perpendicular à reta que vai da origem até o seu ponto: o campo já desenha círculos.",
    facts: () => [['equation', "dy/dx = −x/y"], ["indefinida em", "y = 0"]] },
  circles: { text: "As soluções implícitas x² + y² = r², para r = 1, 2, 3. Cada círculo contém duas soluções, sua metade superior e sua metade inferior.",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "A solução por (0, 2): a metade superior do círculo de raio 2, definida para −2 < x < 2.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "A inclinação da equação, −x/y, no ponto em movimento. Ela coincide com a tangente do círculo.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "Em (±2, 0) a tangente é vertical e −x/y é indefinida. A solução não pode ser continuada além deles como função.",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "O campo de y′ = ½e^(t/3) − y/2.", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "A solução geral para C = ±1, ±2, ±3. O termo Ce^(−t/2) cai pela metade a cada 2 ln 2 ≈ 1.39 unidades de t.",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0: a solução particular (3/5)e^(t/3), o comportamento de longo prazo de toda solução.", facts: () => [["em t = 6", ff(M.linPart(6), 3)]] },
  linLive: { text: "Um membro da família. Onde ele começa, y(0) = 3/5 + C.",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "O campo de −(2xy + 3)/(x² − 1), vertical ao longo de x = ±1, onde N = 0.", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "Curvas de nível de ψ = x²y + 3x − y para C = −6, −3, 0, 3, 6. Para C = ±3 uma das quebras se cancela: em C = 3, y = −3/(x + 1).",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "Onde x² − 1 = 0 a equação não pode ser resolvida para y′. As soluções vivem entre essas retas.", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `A solução por (2, 1) é a curva de nível ψ = ${M.EX_C0}, em x > 1.`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "Uma curva de nível, com C percorrendo seus valores.", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "O campo de y′ = 3y^(2/3). Horizontal ao longo de y = 0, cada vez mais inclinado acima dela.", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["em y = 0", 'undefined']] },
  uniZero: { text: "A solução constante y = 0. Ela satisfaz a equação e a condição inicial.", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "Soluções que ficam em 0 até t = a e depois seguem (t − a)³, para a = 0, 0.75, 1.5. Elas se juntam a y = 0 suavemente: inclinação 0 em t = a.",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "Outra, para um a que se move. Todas passam por (0, 0), então o problema de valor inicial tem infinitas soluções.",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "A solução verdadeira de y′ = y, y(0) = 1.", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "Euler: uma inclinação por passo, tomada no início. Em y′ = y cada passo multiplica y por 1 + h = 1.25. Ele fica para trás porque e^t se curva para cima.",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "Euler aprimorado: a média das inclinações no início e no ponto onde Euler pousa. Cada passo multiplica por 1 + h + h²/2.",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4: quatro inclinações por passo, com pesos 1, 2, 2, 1. Cada passo multiplica por 1 + h + h²/2 + h³/6 + h⁴/24, quase e^h.",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
