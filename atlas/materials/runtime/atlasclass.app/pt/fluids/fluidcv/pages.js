// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Volumes de controle ", sub: "as leis de conservação para o fluido em escoamento ",
    body: `
      <p class="lede">As leis de Newton são escritas para um <b>sistema</b>: um pedaço fixo de matéria. Mas a água não fica parada. Numa bomba, num bocal ou num motor a jato, o fluido entra e sai o tempo todo, e o que o engenheiro quer é a força sobre o equipamento ou a potência necessária.</p>
      <p>Então desenhe um <b>volume de controle</b>: uma região fixa no espaço, com o equipamento dentro. A água que está lá dentro muda a cada instante. O <b>teorema de transporte de Reynolds</b> converte uma lei do sistema em uma lei do volume de controle. Para qualquer grandeza <i>B</i> que o fluido carrega, com <i>b</i> = <i>B</i> por unidade de massa,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>A variação do sistema é igual à variação armazenada dentro da caixa mais o que sai, em termos líquidos, pela sua superfície. Na figura, a água vermelha, o sistema, começa preenchendo exatamente a caixa; um instante depois, parte dela saiu pela face direita, e água nova entrou pela face esquerda.</p>
      <p>Com <i>B</i> igual à massa, à quantidade de movimento e à energia, obtemos as três equações do capítulo.</p> `,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "Um sistema e um volume de controle ",
  },
  {
    kicker: '5.1', title: "Conservação da massa ", sub: "o que entra, fica ou sai ",
    body: `
      <p class="lede">Com <i>B</i> = massa, <i>dm</i><sub>sis</sub>/<i>dt</i> = 0, e o teorema diz que a massa armazenada num volume de controle só varia pelo que atravessa sua superfície:</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>O bocal do Capítulo 4 era o caso permanente: nada armazenado, então entrada = saída. Um tanque enchendo é o caso não permanente. Seu volume de controle é o tanque, com ${f(T.Qin * 1000, 0)} L/s entrando e ${f(T.Qout * 1000, 0)} L/s saindo, sobre um piso de ${T.A} m²:</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>Em ${T.T} s o nível sobe ${f(M.dhdt() * T.T, 2)} m, de ${f(T.h0, 1)} a ${f(M.tankH(1), 1)} m. Troque os números e o tanque esvazia; iguale-os e o nível se mantém, por mais que escoe através dele.</p> `,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "Um tanque enchendo ",
  },
  {
    kicker: '5.2', title: "A equação da quantidade de movimento ", sub: "força a partir da variação do fluxo de quantidade de movimento ",
    body: `
      <p class="lede">Com <i>B</i> = quantidade de movimento, a segunda lei de Newton fica assim: as forças sobre o que está dentro de um volume de controle são iguais à taxa com que a quantidade de movimento sai, menos a taxa com que entra (mais qualquer variação armazenada, nula no escoamento permanente):</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>As forças incluem a pressão sobre a superfície e o empurrão de qualquer sólido cortado pela superfície. É uma equação vetorial; resolva-a uma direção por vez.</p>
      <p>Um jato de ${f(J.D * 100, 0)} cm a ${J.V} m/s transporta ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s. Ele atinge uma placa plana de frente e se espalha para os lados, saindo sem nenhuma velocidade em <i>x</i>. O jato livre está à pressão atmosférica em toda parte, então a única força em <i>x</i> sobre a água é a da placa:</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>A força varia com <i>V</i>²: quando o jato da figura acelera de 6 para 12 m/s, a força cresce de ${f(M.plateF(6), 0)} para ${f(M.plateF(12), 0)} N.</p> `,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "Um jato numa placa plana ",
  },
  {
    kicker: '5.3', title: "Desviando um jato ", sub: "pás e palhetas ",
    body: `
      <p class="lede">Uma pá curva e lisa desvia o jato sem reduzir sua velocidade (desprezando o atrito, Bernoulli à pressão atmosférica mantém a velocidade). Ela muda só a direção, e isso exige uma força.</p>
      <p>O jato chega ao longo de <i>x</i> e sai com ângulo θ. A equação da quantidade de movimento em cada direção dá a força sobre a pá:</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>Desviar o jato de volta (θ = 180°) dobra a força da placa plana: a quantidade de movimento não é apenas anulada, mas invertida. Essa é a ideia por trás de toda pá de turbina e dos copos divididos de uma roda Pelton.</p> `,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "Um jato desviado por uma pá ",
  },
  {
    kicker: '5.4', title: "Uma pá em movimento ", sub: "potência de um jato ",
    body: `
      <p class="lede">Para extrair potência de um jato, a pá precisa se mover: uma força sobre algo parado não realiza trabalho. Coloque a pá num carrinho que se afasta do jato a <i>U</i> e trabalhe no referencial do carrinho, em que o escoamento é permanente.</p>
      <p>Em relação ao carrinho, a água chega a <i>V</i> − <i>U</i>, e menos água atinge a pá a cada segundo: ρ<i>A</i>(<i>V</i> − <i>U</i>). Assim,</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p>Em <i>U</i> = 0 há força, mas não há potência; em <i>U</i> = <i>V</i> o jato nunca alcança a pá. Entre esses extremos, <i>dP</i>/<i>dU</i> = 0 dá a melhor velocidade, <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s: ${f(M.movF(M.MOV_U), 0)} N e ${f(M.movP(M.MOV_U), 0)} W, ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}% dos ${f(M.jetPower(), 0)} W do jato.</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s) ", ylabel: "potência (W) ", label: "Potência em função da velocidade da pá: uma única pá atinge o máximo a um terço da velocidade do jato, uma roda de copos, à metade ", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "uma pá "] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "uma roda "] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p>Uma <b>roda Pelton</b> faz melhor: um copo após o outro encontra o jato, de modo que toda a água é captada, ṁ = ρ<i>AV</i>. Sua melhor velocidade é <i>V</i>/2, em que a água deixa o copo em repouso e todos os ${f(M.jetPower(), 0)} W são aproveitados (desprezando o atrito).</p>`,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "Uma pá num carrinho ",
  },
  {
    kicker: '5.5', title: "Forças em tubos e bocais ", sub: "a pressão também conta ",
    body: `
      <p class="lede">Um bocal na ponta de um tubo acelera a água, então a água precisa ser empurrada para a frente. Desenhe o volume de controle em torno da água dentro do bocal e some as forças em <i>x</i>: a pressão <i>p</i><sub>1</sub> na face de entrada, o empurrão do bocal <i>F<sub>x</sub></i> e a pressão atmosférica (zero manométrica) na saída.</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>Com o bocal do Capítulo 4 (de ${f(N.D1 * 100, 0)} a ${f(N.D2 * 100, 0)} cm, de ${f(N.V1, 0)} a ${f(M.nozV2(), 0)} m/s), Bernoulli até o jato livre dá <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa. A variação da quantidade de movimento é ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N e a força de pressão é <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N; logo,</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>O sinal é a surpresa: o bocal empurra a água <i>para trás</i>. A pressão atrás da água é maior do que o necessário para acelerá-la. Em troca, a água empurra o bocal ${f(M.nozBolts(), 0)} N a jusante, e os parafusos do flange precisam suportar isso por tração. As mangueiras de incêndio dão coice pelo mesmo motivo.</p> `,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "Um bocal parafusado a um tubo ",
  },
  {
    kicker: '5.6', title: "A equação da energia ", sub: "bombas e perdas de carga ",
    body: `
      <p class="lede">Com <i>B</i> = energia, a primeira lei da termodinâmica para escoamento permanente entre uma entrada 1 e uma saída 2, escrita em alturas de carga, é Bernoulli mais dois termos novos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> é a carga que uma bomba adiciona, <i>h<sub>T</sub></i> a carga que uma turbina retira e <i>h<sub>L</sub></i> a carga perdida por atrito, transformada em calor. O Capítulo 6 calcula <i>h<sub>L</sub></i>.</p>
      <p>Uma bomba move ${f(P.Q * 1000, 0)} L/s entre dois reservatórios separados por ${P.dz} m, com perda de ${P.hL} m por atrito. De superfície a superfície, <i>p</i> = 0 e <i>V</i> ≈ 0, logo</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>Essa é a potência que a água recebe. Com rendimento de ${f(P.eta * 100, 0)}%, o motor precisa fornecer ${kW(M.pumpShaft(), 1)}. A linha de energia (EGL) mostra a contabilidade: plana no reservatório, um salto de <i>h<sub>p</sub></i> na bomba e depois uma descida enquanto o atrito consome ${P.hL} m.</p> `,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "Uma bomba elevando água ladeira acima ",
  },
  {
    kicker: '5.7', title: "Turbinas ", sub: "tirando potência da água em queda ",
    body: `
      <p class="lede">Uma turbina usa a equação da energia no sentido oposto: a água cede carga, e a turbina a transforma em trabalho no eixo.</p>
      <p>A água cai ${TU.dz} m de um reservatório até o rio abaixo de uma represa, com vazão de ${f(TU.Q, 0)} m³/s, perdendo ${TU.hL} m por atrito na tubulação forçada. De superfície a superfície,</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["se nada se perdesse: γQ Δz ", kW(M.turbIdeal(), 0)], ["para a turbina: γQ h_T ", kW(M.turbPower(), 0)], [`para o eixo (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]])}
      <p>A potência é γ<i>Q</i> vezes a carga, então uma usina hidrelétrica precisa de muita água ou de grande altura: uma usina a fio d’água num rio grande, ou uma usina de montanha com uma longa queda. O rendimento de uma turbina, acima de 90% nas grandes usinas, está entre os mais altos de qualquer máquina.</p> `,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "Uma turbina abaixo de uma represa ",
  },
];

export const PLATES = {
  cv: { text: "O volume de controle: uma caixa fixa no espaço. A água entra pela face esquerda e sai pela direita. O conteúdo muda; a caixa não. ", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["vazão de entrada = vazão de saída ", "escoamento permanente "]] },
  system: { text: "O sistema: a água que preenchia a caixa num instante, acompanhada enquanto se move. As leis de Newton se aplicam a ele. ", facts: s => [["já saiu ", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["ainda na caixa ", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "O volume de controle é o tanque inteiro. A massa lá dentro cresce a ρ(Q_in − Q_out). ", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "Os dois lugares por onde a água atravessa a superfície do tanque. Só a diferença entre eles importa para o nível. ", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s entrando `]] },
  jetp: { text: "Um jato livre: pressão atmosférica em seu interior, então nenhuma força de pressão age sobre ele ao longo de x. Ele transporta quantidade de movimento a ṁV. ", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV ", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "A placa anula a quantidade de movimento do jato em x. A força que ela sente é o fluxo de quantidade de movimento que remove, ρAV². ", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["a 10 m/s ", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "O jato entrando na pá e saindo dela: a mesma velocidade, outra direção. ", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "A força sobre a pá: ao longo do jato, ṁV(1 − cos θ); transversal a ele, ṁV sen θ, para o lado de onde o jato veio. ", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "O bocal fixo. A água alcança o carrinho a V − U em relação a ele e deixa a pá a V − U para trás, em relação ao carrinho. ", facts: () => [['V', `${J.V} m/s`], ["V − U ", `${f(J.V - M.MOV_U, 2)} m/s`], ["sai, vista do solo ", `${f(J.V - 2 * M.MOV_U, 2)} m/s para trás`]] },
  cart: { text: "A pá desvia a água em 180° e é empurrada por F = ρA(V − U)²(1 − cos θ). Em U = V/3, a potência FU é máxima. ", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU ", `${f(M.movP(M.MOV_U), 0)} W`], ["potência do jato ", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "O volume de controle contém a água no bocal. A pressão a empurra para dentro na entrada; ela sai mais rápido pela saída. ", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁) ", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "A água empurra o bocal para jusante; seis parafusos o seguram, sob tração. ", facts: () => [["força sobre o bocal ", `${f(M.nozBolts(), 1)} N`], ["por parafuso ", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "As duas superfícies estão à pressão atmosférica e quase em repouso, então suas cargas são apenas suas alturas. ", facts: () => [["Δz ", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "O rotor gira e lança a água para fora, elevando sua pressão: h_p metros de carga. ", facts: () => [['h_p', `${M.pumpHead()} m`], ["para a água ", kW(M.pumpPower(), 2)], [`eixo (η = ${P.eta}) `, kW(M.pumpShaft(), 2)]] },
  pline: { text: "A EGL: plana no reservatório inferior, sobe h_p na bomba e desce h_L ao longo do tubo até a superfície do reservatório superior. ", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz ", `${P.dz} m`]] },
  dam: { text: `A superfície do reservatório e a água de jusante estão separadas por ${TU.dz} m, ambas à pressão atmosférica.`, facts: () => [["Δz ", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "O rotor gira quando a água passa por ele, acionando o gerador acima. A água sai com h_T a menos de carga.", facts: () => [['h_T', `${M.turbHead()} m`], ["para a turbina", kW(M.turbPower(), 0)], [`para o eixo (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]] },
  tline: { text: "A EGL desce h_L na tubulação forçada e depois cai h_T na turbina, até a água de jusante.", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
