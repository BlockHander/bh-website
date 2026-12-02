// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Cinemática plana de um corpo rígido", sub: "como se move cada ponto de um corpo",
    body: `
      <p class="lede">Uma partícula tem uma só velocidade. Um corpo rígido tem uma velocidade diferente em cada ponto, e a tarefa do capítulo é achá-las todas a partir de poucos números: o movimento de um ponto e a rapidez com que o corpo gira.</p>
      <p>Um corpo que se move em um plano faz uma de três coisas:</p>
      <ul>
        <li><b>Translação</b>: toda reta nele mantém sua direção, então todo ponto tem a mesma velocidade e aceleração. Pode se mover ao longo de uma reta ou de uma curva (a cabine de uma roda-gigante).</li>
        <li><b>Rotação em torno de um eixo fixo</b>: todo ponto se move em um círculo em torno do eixo (um volante de inércia, uma porta).</li>
        <li><b>Movimento plano geral</b>: as duas coisas ao mesmo tempo (uma roda rolando, uma biela).</li>
      </ul>
      <p>Uma roda de raio ${M.WH.r} m rola sem deslizar a ${M.WH.v} m/s, portanto gira a ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)}. Seu ponto de contato está em repouso naquele instante. Todos os outros pontos se movem como se a roda girasse em torno do ponto de contato: o centro a ${M.WH.v} m/s, o topo a ${g(M.V_TOP)} m/s, o dobro da velocidade da roda, e os pontos na altura do eixo a ${g(M.V_SIDE, 2)} m/s, a 45° para baixo ou para cima. Um ponto da borda traça uma ciclóide, parando a cada vez que toca a estrada.</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "O topo se move com o dobro da velocidade",
  },
  {
    kicker: '5.1', title: "Rotação em torno de um eixo fixo", sub: "θ, ω e α, e os pontos que eles carregam",
    body: `
      <p class="lede">Um corpo que gira em torno de um eixo fixo é descrito por um único ângulo θ, assim como uma partícula em uma reta o é por uma única posição. Sua <b>velocidade angular</b> e sua <b>aceleração angular</b> são</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>e com α constante as fórmulas do Capítulo 1 se transpõem: ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}.</p>
      <p>Um ponto a um raio <i>r</i> se move em um círculo, então as componentes normal e tangencial do Capítulo 1 dão seu movimento:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>Um volante de inércia de raio ${M.FW.r} m parte do repouso com α = ${M.FW.al} rad/s². Após ${M.FW.T} s, ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} e ele girou ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}, pouco menos de uma volta. Um ponto de sua borda então se move a ${g(M.VR_FW, 2)} m/s com</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>quase toda ela em direção ao eixo. A figura então o deixa girar livremente e o leva ao repouso; no gráfico de ω em função de <i>t</i>, a inclinação é α e a área é o ângulo girado.</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "Inclinação α, área θ",
  },
  {
    kicker: '5.2', title: "Engrenagens e correias", sub: "uma só velocidade onde se tocam",
    body: `
      <p class="lede">Duas engrenagens engrenadas, ou duas polias ligadas por uma correia que não desliza, compartilham uma só velocidade: os dentes (ou a correia) no contato se movem juntos. Esse único fato liga suas rotações.</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>A engrenagem A, de raio ${M.GR.rA} m, gira a ${M.GR.wA} rad/s e move a engrenagem B, de raio ${M.GR.rB} m. Onde os dentes se encontram, as duas bordas se movem a ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)}, então</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>no sentido oposto. A engrenagem maior gira ${M.GR.rB / M.GR.rA} vezes mais devagar; o número de dentes está na mesma razão (8 para 20 aqui), já que os dentes são igualmente espaçados nas duas bordas. Uma correia mantém o sentido em vez de invertê-lo, a menos que seja cruzada.</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "Mesma velocidade na borda, giro diferente",
  },
  {
    kicker: '5.3', title: "Velocidade relativa", sub: "a velocidade de B a partir da de A",
    body: `
      <p class="lede">Observado a partir de um ponto A do corpo, qualquer outro ponto B só pode se mover em um círculo em torno de A, já que a distância entre eles é fixa. Assim a velocidade de B é a velocidade de A mais uma rotação em torno de A:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>No plano, ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}: a parte relativa é ω vezes a distância, transversal à reta AB.</p>
      <p>Um mecanismo biela-manivela: a manivela OA, de ${M.SC.r} m, gira a uma taxa constante de ${M.SC.w} rad/s no sentido anti-horário; a biela AB, de ${M.SC.l} m, move o deslizador B ao longo da reta que passa por O. Em θ = ${M.SC.deg}°, A se move a ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} transversalmente à manivela, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}, e ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m. B só se move ao longo de <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>logo ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (sentido horário) e ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}: o deslizador se move em direção a O a ${g(-C.vB, 2)} m/s. As setas finas em B somam as duas parcelas. O gráfico mostra v<sub>B</sub> ao longo de toda a volta: zero nos dois pontos mortos, onde a manivela e a biela se alinham.</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "Duas parcelas compõem a velocidade de B",
  },
  {
    kicker: '5.4', title: "O centro instantâneo", sub: "o ponto em torno do qual o corpo gira, por ora",
    body: `
      <p class="lede">Em qualquer instante, um corpo em movimento plano (que não seja de translação) tem um ponto, talvez fora do corpo, cuja velocidade é nula: seu <b>centro instantâneo de velocidade nula</b>, o CIR. Nesse instante, todo ponto se move como se o corpo girasse em torno do CIR:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>perpendicularmente à reta que vai do CIR ao ponto. Para achá-lo, trace as perpendiculares às velocidades de dois pontos; elas se cruzam no CIR. O CIR de uma roda que rola é seu ponto de contato, como mostrou a abertura.</p>
      <p>Uma escada de ${M.LD.L} m desliza com o topo A em uma parede e o pé B no piso; B é puxado para fora a ${M.LD.vB} m/s. Quando a escada faz ${M.LD.deg}° com o piso, a perpendicular a v<sub>B</sub> é vertical por B e a perpendicular a v<sub>A</sub> é horizontal por A, então o CIR está ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m acima de B e ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m afastado de A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>para baixo. O ponto médio, G, está sempre a ${M.LD.L / 2} m do CIR (metade da diagonal do retângulo que ele forma com o canto), então ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}, e G se move em um círculo em torno do canto. O CIR se move conforme a escada desliza: é um centro apenas para velocidades, não para acelerações.</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "Girando em torno de um ponto em movimento",
  },
  {
    kicker: '5.5', title: "Aceleração relativa", sub: "a aceleração de B a partir da de A",
    body: `
      <p class="lede">Derivar a regra da velocidade dá a regra da aceleração. Visto de A, o ponto B se move em um círculo em torno de A, então sua aceleração relativa tem uma parte tangencial e uma normal:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>Ache primeiro ω a partir das velocidades; ele entra ao quadrado. O CIR não ajuda aqui: sua própria aceleração não é nula.</p>
      <p>O mesmo mecanismo biela-manivela em θ = ${M.SC.deg}°. A manivela gira com velocidade constante, então a aceleração de A é toda em direção a O, ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}. Com ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} da página 5.3, a parte normal é ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}. A aceleração de B é só ao longo de <i>x</i>, portanto:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>logo ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (sentido anti-horário) e ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}. O gráfico mostra a<sub>B</sub> em uma volta: maior no ponto morto externo, ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² em direção a O, e menor no interno, ${g(M.crank(Math.PI).aB, 2)} m/s². Um motor a pistão é sacudido exatamente por essa irregularidade.</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "Três parcelas compõem a aceleração de B",
  },
  {
    kicker: '5.6', title: "Rolamento sem deslizamento", sub: "o centro e o giro, ligados entre si",
    body: `
      <p class="lede">Uma roda que rola sem deslizar gira uma vez a cada circunferência percorrida, então seu centro e seu giro estão ligados:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>O ponto de contato tem velocidade nula, mas não aceleração nula. Aplique a regra da aceleração relativa de G ao ponto de contato C, que está a uma distância <i>r</i> diretamente abaixo: a parte em α é ${tex.inline(String.raw`\alpha r`)} para trás, o que cancela exatamente ${tex.inline(String.raw`a_G`)}, e o que resta é</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>Um disco de raio ${M.RL.r} m rola a ${M.RL.v} m/s e acelera a ${M.RL.a} m/s², então ω = ${M.W_RL} rad/s e α = ${M.AL_RL} rad/s². Seu ponto de contato acelera para cima a ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)}: ele está sendo levantado do chão enquanto o próximo desce. O ponto do topo tem ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² para a frente e ${g(-M.A_TOP[1])} m/s² para baixo, ${g(Math.hypot(...M.A_TOP), 2)} m/s² no total. À medida que a figura acelera, as parcelas em ω² crescem com o quadrado da velocidade, enquanto a<sub>G</sub> permanece o mesmo.</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "Parado, mas acelerando",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `Uma roda de raio ${M.WH.r} m rolando a ${M.WH.v} m/s sem deslizar.`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "As velocidades dos pontos na vertical e na altura do eixo. Cada uma é ω vezes sua distância ao contato com o solo, perpendicular a essa reta.", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["na altura do eixo", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "O ponto de contato: em repouso neste instante. A reta tracejada pelas pontas das setas passa por ele.", facts: () => [['v', '0']] },
  wCyc: { text: "Um ponto da borda. Sua trajetória é uma ciclóide, com uma cúspide a cada vez que toca o chão.", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `Um volante de inércia de raio ${M.FW.r} m em um eixo fixo.`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "Um ponto da borda. Sua velocidade é ωr, ao longo da borda.", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "A aceleração do ponto da borda: αr ao longo da borda e ω²r em direção ao eixo.", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω em função de t: sobe a 3 rad/s², fica constante, depois desce a 3 rad/s². A área sombreada é o ângulo girado.", facts: () => [["percurso todo", `${g(6 * Math.PI, 2)} rad (3 voltas)`]] },
  gA: { text: `Engrenagem A, raio ${M.GR.rA} m, 8 dentes.`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `Engrenagem B, raio ${M.GR.rB} m, 20 dentes.`, facts: () => [['ω', `${g(M.W_B)} rad/s, no sentido contrário`]] },
  gV: { text: "Onde os dentes se encontram, as duas bordas se movem juntas.", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `A manivela, ${M.SC.r} m, girando a uma taxa constante de ${M.SC.w} rad/s em torno de O.`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "A velocidade de A, transversal à manivela, e a de B, ao longo da guia.", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "Em B: uma cópia de v_A, depois ω_AB × r_B/A a partir de sua ponta. Elas somam v_B.", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "A velocidade do deslizador para cada ângulo da manivela. É zero nos dois pontos mortos.", facts: () => [["a 60°", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `Uma escada de ${M.LD.L} m, com o pé puxado para fora e depois empurrado de volta a ${M.LD.vB} m/s.`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "O centro instantâneo: perpendiculares às velocidades de A e B. Ele se move conforme a escada desliza.", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "As velocidades das duas extremidades, cada uma ω vezes sua distância ao CIR.", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "O ponto médio da escada: sempre a L/2 do canto, portanto se move em um círculo.", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "O mecanismo biela-manivela da página 5.3.", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "As acelerações de A (em direção a O) e de B (ao longo da guia).", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "Em B: uma cópia de a_A, depois α_AB × r_B/A, depois −ω_AB² r_B/A. Elas somam a_B.", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "A aceleração do deslizador para cada ângulo da manivela.", facts: () => [["a 60°", `${g(C.aB, 2)} m/s²`], ["a 0°", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `Um disco de raio ${M.RL.r} m, rolando e acelerando a ${M.RL.a} m/s².`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "A aceleração do centro, ao longo do piso, e sua velocidade.", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "O ponto de contato: em repouso no instante, mas acelerando para cima com ω²r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "O topo e os dois pontos na altura do centro, cada um a_G + α × r − ω² r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
