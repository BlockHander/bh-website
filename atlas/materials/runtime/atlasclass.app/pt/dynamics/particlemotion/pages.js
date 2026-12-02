// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Cinemática da partícula", sub: "onde está, com que velocidade, em que direção",
    body: `
      <p class="lede">A dinâmica é a parte da mecânica que trata dos corpos que aceleram. Ela tem duas metades: a <b>cinemática</b>, a geometria do movimento (posição, velocidade, aceleração, sem perguntar o que as causa), e a <b>cinética</b>, que relaciona esse movimento às forças que o causam. Este capítulo é de cinemática, para uma <b>partícula</b>: um corpo cujo tamanho e rotação não importam para a pergunta feita.</p>
      <p>O lugar de uma partícula é seu vetor posição <b>r</b>(<i>t</i>). Sua velocidade é a rapidez com que ele muda, e sua aceleração é a rapidez com que a velocidade muda:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>A partícula na figura percorre um oval. Sua velocidade (azul) está sempre ao longo da trajetória. Sua aceleração (vermelha) não: aqui ela aponta para o centro do oval o tempo todo, de modo que acelera a partícula em dois quartos da volta e a freia nos outros dois, além de curvar sua trajetória.</p>
      <p>O capítulo descreve esse movimento nas coordenadas que convêm ao problema: ao longo de uma reta, em <i>x</i> e <i>y</i>, ao longo da trajetória e transversalmente a ela, ou para fora a partir de um centro giratório. Depois liga partículas por um cabo e compara dois observadores em movimento.</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "Velocidade ao longo da trajetória, aceleração não",
  },
  {
    kicker: '1.1', title: "Movimento retilíneo", sub: "posição, velocidade e aceleração em uma reta",
    body: `
      <p class="lede">Em uma reta, a posição é um único número <i>s</i>, medido a partir de uma origem fixa O, e o mesmo vale para a velocidade e a aceleração. Seus sinais dão suas direções.</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>A terceira relação vem de eliminar <i>dt</i> entre as duas primeiras; é a que se usa quando <i>a</i> é conhecida em função da posição.</p>
      <p>A partícula aqui se move com ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m, com <i>t</i> em s) durante ${tex.inline(String.raw`0 \le t \le ${M.T1}`)}. Derivando,</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>A velocidade é nula em <i>t</i> = ${M.STOPS1[0]} s e ${M.STOPS1[1]} s: a partícula para e volta. Assim, o <b>deslocamento</b> nos 6 s, ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}, não é a <b>distância percorrida</b>, que soma cada trecho sem o sinal:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>Velocidade e aceleração não precisam ter o mesmo sinal. Para 1 &lt; <i>t</i> &lt; 3 s, <i>v</i> &lt; 0 e <i>a</i> &lt; 0: a partícula se move no sentido de −<i>s</i> e acelera. Para 3 &lt; <i>t</i> &lt; 5 s, <i>a</i> &gt; 0 enquanto <i>v</i> &lt; 0, portanto ela desacelera.</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "s, v e a de uma partícula",
  },
  {
    kicker: '1.2', title: "Aceleração constante", sub: "três equações, uma distância de frenagem",
    body: `
      <p class="lede">Quando <i>a</i> é uma constante <i>a</i><sub>c</sub>, as três relações se integram em forma fechada, a partir de <i>s</i> = <i>s</i>₀ e <i>v</i> = <i>v</i>₀ em <i>t</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>A terceira vem de ${tex.inline(String.raw`v\,dv = a_c\,ds`)} e não precisa do tempo. Elas valem apenas enquanto <i>a</i> é constante: a gravidade perto do solo, uma frenagem constante. Estão erradas para uma mola, uma força de arrasto ou um foguete.</p>
      <p>Um carro a ${M.BRAKE.v0} m/s freia com uma desaceleração constante de ${-M.BRAKE.a} m/s². Fazendo <i>v</i> = 0,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p>O gráfico de <i>v</i> em função de <i>s</i> é uma parábola deitada. O carro perde metade de sua velocidade só depois de ${g(M.S_HALF, 1)} m, três quartos do caminho: a energia cinética vai com <i>v</i>², então a primeira metade da velocidade consome três quartos da distância de frenagem. Dobre a velocidade e a distância de frenagem fica quatro vezes maior.</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "Frenagem: v em função de s",
  },
  {
    kicker: '1.3', title: "Movimento a partir de gráficos", sub: "inclinações e áreas",
    body: `
      <p class="lede">Quando o movimento muda por etapas (acelera, mantém, freia), nenhuma fórmula única o descreve. Os gráficos descrevem. Dois fatos permitem lê-los:</p>
      <ul>
        <li>a <b>inclinação</b> do gráfico <i>s</i>–<i>t</i> é <i>v</i>, e a inclinação do gráfico <i>v</i>–<i>t</i> é <i>a</i>;</li>
        <li>a <b>área</b> sob o gráfico <i>a</i>–<i>t</i> é a variação de <i>v</i>, e a área sob o gráfico <i>v</i>–<i>t</i> é a variação de <i>s</i>.</li>
      </ul>
      <p>O trem aqui chega a 20 m/s em 10 s, mantém essa velocidade por 20 s e depois para em 5 s. Suas acelerações são as três inclinações, 2, 0 e −4 m/s². Sua distância é a área sob <i>v</i>, um triângulo, um retângulo e um triângulo:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>Abaixo, a área é desenhada à medida que se acumula em <i>s</i>(<i>t</i>). Onde <i>v</i> cresce, <i>s</i> se curva para cima (uma parábola); onde <i>v</i> é constante, <i>s</i> é uma reta; na frenagem ela se curva e se achata em ${g(M.S_ER)} m, onde a inclinação, a velocidade, chega a zero.</p>
      <p>A mesma leitura funciona no sentido inverso. Um gráfico <i>a</i>–<i>s</i> dá <i>v</i> por meio de ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)}: a área sob ele é metade da variação de <i>v</i>².</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "A área sob v é s",
  },
  {
    kicker: '1.4', title: "Movimento curvilíneo: x e y", sub: "dois problemas retilíneos ao mesmo tempo",
    body: `
      <p class="lede">No plano, ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}, e como <b>i</b> e <b>j</b> nunca mudam, cada componente é derivada separadamente: ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} e o mesmo para <i>y</i>. Um movimento curvo se torna dois movimentos retilíneos que compartilham um mesmo relógio.</p>
      <p>O projétil é o caso clássico. Ignorando o ar, ${tex.inline(String.raw`a_x = 0`)} e ${tex.inline(String.raw`a_y = -g`)}. Uma bola sai do solo plano a ${M.PROJ.v0} m/s, ${M.PROJ.deg}° acima da horizontal:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>Na vertical, é um problema de aceleração constante. Ela fica no ar até <i>y</i> = 0 de novo, ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}, e sobe até ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}. Na horizontal, a velocidade é constante, então ela cai a</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>de distância. Eliminando <i>t</i>, obtém-se a trajetória, ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}: uma parábola. No topo, <i>v<sub>y</sub></i> = 0, mas a velocidade escalar não: ela é <i>v<sub>x</sub></i>, ${g(M.VX0, 2)} m/s, e a aceleração ainda é <i>g</i> para baixo.</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "Um projétil em x e y",
  },
  {
    kicker: '1.5', title: "Componentes normal e tangencial", sub: "ao longo da trajetória e em direção ao seu centro",
    body: `
      <p class="lede">Quando a trajetória é conhecida (uma estrada, uma pista), muitas vezes é mais simples medir ao longo dela. Seja <b>u</b><sub>t</sub> apontando no sentido em que a partícula se move e <b>u</b><sub>n</sub> em direção ao centro de curvatura. Então</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>em que ρ é o <b>raio de curvatura</b> da trajetória naquele ponto. As duas partes têm funções diferentes: <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> muda a velocidade escalar, <i>a<sub>n</sub></i> = <i>v</i>²/ρ muda a direção. Em uma estrada reta, ρ é infinito e <i>a<sub>n</sub></i> = 0; com velocidade escalar constante, <i>a<sub>t</sub></i> = 0, mas uma partícula em curva ainda acelera.</p>
      <p>Um carro em uma curva de raio ${M.NT.rho} m está a ${M.NT.v} m/s e ganha velocidade a ${M.NT.at} m/s²:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>Para uma trajetória dada como <i>y</i>(<i>x</i>), o raio de curvatura é</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>Na figura, o carro acelera em metade de cada volta e desacelera na outra metade. Veja <i>a<sub>t</sub></i> inverter de sentido enquanto <i>a<sub>n</sub></i> sempre aponta para dentro, maior onde o carro é mais rápido.</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ muda a velocidade; aₙ muda a direção",
  },
  {
    kicker: '1.6', title: "Coordenadas polares", sub: "para fora a partir de um centro e em torno dele",
    body: `
      <p class="lede">Quando uma partícula é localizada por sua distância <i>r</i> a um ponto e um ângulo θ (um radar, um braço giratório, um planeta), use <b>u</b><sub>r</sub> apontando para fora e <b>u</b><sub>θ</sub> perpendicular a ele, no sentido de θ crescente. Ambos giram junto com θ, e essa rotação acrescenta termos:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} é a parte centrípeta, apontando para dentro. ${tex.inline(String.raw`2\dot r\dot\theta`)} é a parte de <b>Coriolis</b>: um colar que desliza para fora ao longo de um braço giratório precisa ser empurrado lateralmente, porque mais longe o braço se move mais rápido.</p>
      <p>Em um instante, um colar está em <i>r</i> = ${M.PO.r} m, deslizando para fora a ${M.PO.rd} m/s e acelerando a ${M.PO.rdd} m/s², enquanto o braço gira a uma taxa constante de ${M.PO.thd} rad/s:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Assim, o colar se move a ${g(M.V_PO, 2)} m/s e acelera a ${g(M.A_PO, 2)} m/s², principalmente para dentro, mesmo estando acelerando para fora ao longo do braço.</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "Um colar em um braço giratório",
  },
  {
    kicker: '1.7', title: "Movimento dependente", sub: "um cabo, dois blocos",
    body: `
      <p class="lede">Partículas ligadas por um cabo inextensível não se movem livremente: o comprimento do cabo fixa como suas posições se relacionam. Meça cada posição a partir de uma referência fixa, some os trechos do cabo e iguale o total a uma constante.</p>
      <p>Aqui o cabo está preso ao teto, desce e contorna a polia que sustenta o bloco B, sobe por uma polia fixa e desce até o bloco A. Medindo <i>s<sub>A</sub></i> e <i>s<sub>B</sub></i> para baixo a partir do teto, dois ramos pendem até B e um até A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>Os comprimentos de cabo enrolados nas polias são constantes, então desaparecem na derivação. Se A é puxado para baixo a ${M.PU.vA} m/s, ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}: B sobe a ${g(-M.VB)} m/s. Ele se move metade da distância porque cada metro que sobe consome cabo dos dois ramos.</p>
      <p>O método funciona para qualquer arranjo: uma equação por cabo, quantos cabos forem necessários. Um bloco pendurado em uma polia com <i>n</i> ramos se move com 1/<i>n</i> da velocidade da extremidade livre, e por isso um talha troca distância por força.</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "Movimento relativo", sub: "o que um observador em movimento vê",
    body: `
      <p class="lede">A posição de B vista de A é ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}. Derivando, para observadores que se movem sem girar,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>O carro A vai para o leste a ${M.REL.vA[0]} m/s e o carro B para o norte a ${M.REL.vB[1]} m/s. Para um passageiro em A, a velocidade de B é</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>dirigida a ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} ao norte do oeste. O passageiro vê B deslizar para trás e para o lado a ${g(M.VBA_MAG)} m/s, embora nenhum dos carros ande tão rápido.</p>
      <p>O triângulo de vetores à direita é a equação desenhada: <b>v</b><sub>A</sub> ponta com cauda de <b>v</b><sub>B/A</sub> dá <b>v</b><sub>B</sub>. A chuva na janela de um carro em movimento, um avião voando com vento e um barco atravessando uma correnteza são o mesmo triângulo. Quando o observador também <i>gira</i> (uma plataforma rotativa), aparecem termos extras; o Capítulo 5 os trata para corpos rígidos.</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "Um oval, x = 4 cos θ, y = 2.2 sen θ, com θ crescendo a uma taxa constante.", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "A partícula. Seu vetor posição vai do centro até ela.", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "A velocidade é tangente à trajetória em cada ponto: a partícula vai para onde está apontando.", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["velocidade (por unidade de θ̇)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "A aceleração aponta para o centro. Sua parte ao longo da velocidade muda a velocidade escalar; sua parte transversal a ela curva a trajetória da partícula.", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["ao longo da trajetória", g(along, 2)], [along > 1e-3 ? "acelerando" : along < -1e-3 ? "desacelerando" : 'steady', '']]; } },
  rParticle: { text: "A partícula em sua reta. A seta azul é sua velocidade; ela se inverte em t = 1 s e 5 s.", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t. Seu ponto mais alto é em t = 1 s, o mais baixo em t = 5 s.", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15, a inclinação de s. Seus zeros são onde a partícula inverte o sentido.", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["distância, de 0 a 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18, a inclinação de v. Negativa antes de t = 3 s, positiva depois.", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `O carro, freando a uma taxa constante de ${-M.BRAKE.a} m/s² a partir de ${M.BRAKE.v0} m/s.`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "Velocidade em função da distância: v = √(v₀² + 2as). Íngreme no fim: os últimos metros perdem mais velocidade.", facts: () => [["v em s = 31.25 m", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v cai pela metade em", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "Onde o carro para: v₀²/(2|a|).", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "Velocidade em três trechos retos. Cada inclinação é uma aceleração.", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "A área sob v de 0 a t é a distância que o trem percorreu.", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "s(t), construído a partir da área. Sua inclinação em cada instante é v.", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "A parábola que a bola segue, sem resistência do ar.", facts: () => [["tempo de voo", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `A bola, a partir de solo plano a ${M.PROJ.v0} m/s e ${M.PROJ.deg}°.`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "A velocidade e suas componentes. vₓ permanece igual; v_y diminui até zero no topo e cresce para baixo depois.", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "Gravidade: a única aceleração, a mesma em todos os pontos do voo.", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "Uma estrada circular: seu raio de curvatura é o mesmo em todo lugar.", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `O carro, dando uma volta a cada ${M.NT_LAP} s em média, mais rápido em um lado da volta do que no outro.`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "Velocidade ao longo de uₜ, o sentido do movimento.", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt, ao longo da trajetória: para a frente enquanto o carro acelera, para trás enquanto desacelera.", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ, em direção ao centro. Nunca se anula em uma curva, nem com velocidade escalar constante.", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "A aceleração total: as duas partes somadas. Aponta para dentro da curva, à frente ou atrás do raio.", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `O braço gira em torno de O a uma taxa constante, uma volta a cada ${M.PO_RUN} s.`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "O colar desliza para dentro e para fora ao longo do braço enquanto ele gira.", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "Parte radial ṙ (ao longo do braço) e parte transversal rθ̇ (transversal a ele).", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇² e a_θ = rθ̈ + 2ṙθ̇. O termo 2ṙθ̇ é a aceleração de Coriolis.", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "Uma polia fixa apenas faz o cabo contornar uma esquina.", facts: () => [] },
  dCord: { text: "O cabo. Seu comprimento é fixo, então as posições de A e B estão ligadas: 2s_B + s_A = L.", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "O bloco B pende de dois ramos. Ele se move com metade da velocidade de A, no sentido contrário.", facts: () => [["quando v_A = 2 m/s para baixo", `B sobe ${g(-M.VB)} m/s`]] },
  dA: { text: "Bloco A na extremidade livre do cabo.", facts: s => [["A se moveu", `${g(M.puA(P('pulley', s)), 2)} m para baixo`], ["B se moveu", `${g(-M.puB(P('pulley', s)), 2)} m para baixo`]] },
  lRoads: { text: "Duas ruas em ângulo reto. Os dois carros passam pelo cruzamento no mesmo instante.", facts: () => [] },
  lA: { text: "Carro A, indo para o leste.", facts: () => [['v_A', `${M.REL.vA[0]} m/s para o leste`]] },
  lB: { text: "Carro B, indo para o norte.", facts: () => [['v_B', `${M.REL.vB[1]} m/s para o norte`]] },
  lTri: { text: "A equação v_B = v_A + v_B/A, desenhada ponta com cauda.", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "A velocidade de B como um passageiro em A a vê: para trás (oeste) e para o norte.", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `${g(M.VBA_DEG, 1)}° ao norte do oeste`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
