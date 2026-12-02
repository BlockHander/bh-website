// Chapter 4, page by page: machines and surges in water systems (hydropower, turbines, pumps, cavitation at the
// inlet, water hammer). Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const PL = M.PLANT, PE = M.PELTON, OP = M.OP, NP = M.NPSH, HM = M.HAMMER;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Bombas, turbinas e transitórios", sub: "máquinas que trocam altura de carga",
    body: `
      <p class="lede">Os sistemas de água funcionam com a <b>altura de carga</b>: energia por unidade de peso, medida em metros de coluna de água. Uma turbina tira altura de carga do escoamento e a transforma em trabalho no eixo; uma bomba coloca altura de carga. Ambas obedecem à equação da energia de Fluidos, com um termo de máquina acrescentado.</p>
      <p>A figura é uma usina hidrelétrica: um reservatório ${PL.H} m acima do canal de fuga e um conduto forçado levando ${f(PL.Q, 0)} m³/s até uma turbina e seu gerador.</p>
      <p>Este capítulo dimensiona essa usina, escolhe a turbina certa para uma altura de queda, descobre onde uma bomba vai operar em seu sistema de tubulação, evita que sua entrada ferva e mostra por que fechar uma válvula de golpe pode estourar um tubo.</p>`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "Um reservatório, um conduto forçado e uma turbina",
  },
  {
    kicker: '4.1', title: "Hidrelétrica", sub: "P = ηρgQH",
    body: `
      <p class="lede">A cada segundo, uma massa ρ<i>Q</i> de água cai pela altura <i>H</i>, liberando ρ<i>gQH</i> de energia potencial. A turbina e o gerador transformam uma fração η dela em eletricidade:</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p>Com <i>H</i> = ${PL.H} m, <i>Q</i> = ${f(PL.Q, 0)} m³/s e η = ${PL.eta}: a água oferece ${f(PL.Pin / 1e6, 2)} MW e a usina entrega ${f(PL.P / 1e6, 2)} MW. Funcionando o ano todo, isso dá cerca de ${f(PL.year / 1000, 1)} GWh.</p>
      <p>Altura e vazão se compensam: a mesma potência vem de ${f(PL.Q / 2, 0)} m³/s com ${PL.H * 2} m, ou de ${PL.Q * 10} m³/s com ${PL.H / 10} m. Grandes turbinas modernas chegam a rendimentos acima de 90%.</p>
      <p>A rigor, <i>H</i> é a <b>queda líquida</b>: a queda bruta menos as perdas por atrito no conduto forçado (Darcy–Weisbach, de Fluidos), que um projetista mantém em poucos por cento.</p>`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "A altura de queda com que a turbina trabalha",
  },
  {
    kicker: '4.2', title: "Turbinas e altura de queda", sub: "Pelton, Francis, Kaplan",
    body: `
      <p class="lede">Grandes alturas dão jatos rápidos e pouca vazão; pequenas alturas dão vazões enormes e lentas. Cada caso pede um rotor diferente:</p>
      <table class="data"><tr><th></th><th>serve para</th><th>como</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p>Uma <b>roda Pelton</b> transforma a altura de queda em um jato livre. Sob ${PE.H} m, o jato sai a ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s. Cada pá desvia o jato quase de volta sobre si mesmo; a força sobre ela é proporcional a <i>v</i> − <i>u</i>, e a potência a <i>u</i>(<i>v</i> − <i>u</i>), que é máxima quando as pás se movem à metade da velocidade do jato:</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>Então a água deixa a pá quase sem velocidade: toda a sua energia ficou para trás. Em um raio de ${PE.R} m, isso dá ${f(PE.rpm, 0)} rpm.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "velocidade da pá u / velocidade do jato v", ylabel: "potência, u(v − u) / v²", label: "Potência nas pás em função da velocidade das pás: uma parábola com o pico na metade da velocidade do jato", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">A roda é mostrada girando bem devagar.</p>`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "Um jato movendo uma roda Pelton",
  },
  {
    kicker: '4.3', title: "Bomba e sistema", sub: "onde as curvas se cruzam",
    body: `
      <p class="lede">Uma bomba centrífuga dá menos altura de carga quanto mais vazão entrega: sua <b>curva da bomba</b> cai a partir da altura de carga com vazão nula. O sistema de tubos exige mais altura de carga quanto mais água transporta: a elevação estática mais as perdas por atrito e em conexões, que crescem com <i>Q</i>²:</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>A bomba opera onde as duas se encontram, o <b>ponto de operação</b>: <i>Q</i> = ${f(OP.Q, 3)} m³/s com <i>H</i> = ${f(OP.H, 1)} m. Nenhum outro ponto é possível: com qualquer outra vazão, a bomba daria mais ou menos altura de carga do que os tubos exigem, e a vazão mudaria até os dois concordarem.</p>
      <p>Fechar parcialmente uma válvula acrescenta perda, torna a curva do sistema mais íngreme e desloca o ponto para cima e para a esquerda: menos vazão, mais altura de carga. É assim que se estrangula a vazão, e é por isso que isso desperdiça energia.</p>
      <p class="hintline">A válvula fecha um pouco e abre de novo.</p>`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "Uma curva de bomba, uma curva do sistema e onde elas se cruzam",
  },
  {
    kicker: '4.4', title: "Cavitação na entrada", sub: "altura de sucção positiva líquida",
    body: `
      <p class="lede">Uma bomba que aspira água de baixo reduz a pressão na própria entrada. Se ela cai até a pressão de vapor, a água ferve ali e a bomba cavita, perdendo altura de carga e corroendo o rotor (Capítulo 3). A altura de carga disponível acima da pressão de vapor na entrada é o <b>NPSH</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>A atmosfera fornece ${f(NP.atm)} m de coluna de água; a pressão de vapor a 20 °C consome ${f(NP.vap, 3)} m. Com a bomba ${NP.lift} m acima do poço e ${NP.loss} m de perda na sucção, NPSH<sub>A</sub> = ${f(NP.avail)} m. O fabricante diz que esta bomba precisa de NPSH<sub>R</sub> = ${f(NP.req, 1)} m, então ela está segura, mas só até uma elevação de ${f(NP.maxLift)} m.</p>
      <p>Nenhuma bomba de sucção, por mais forte que seja, consegue elevar água fria mais de cerca de ${f(NP.atm - NP.vap, 0)} m: quem empurra é a atmosfera. Em poços profundos, a bomba fica no fundo.</p>`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "Uma elevação por sucção e seu balanço de altura de carga",
  },
  {
    kicker: '4.5', title: "Golpe de aríete", sub: "parando uma coluna de água",
    body: `
      <p class="lede">Feche uma válvula instantaneamente no fim de um tubo longo e a água contra ela para de repente. A parada não chega ao resto do tubo de uma vez: ela viaja contra a corrente como uma onda de pressão, à velocidade do som no tubo, <i>a</i>, elevando a pressão pelo salto de <b>Joukowsky</b>:</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>Para água a ${HM.V} m/s em uma adutora de aço em que <i>a</i> ≈ ${HM.a} m/s (menos que os ${HM.aWater} m/s da água sozinha, porque a parede do tubo se dilata), Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa, cerca de ${f(HM.atm, 0)} atmosferas, ou ${f(HM.dH, 0)} m de altura de carga.</p>
      <p>A onda chega ao reservatório depois de <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s, reflete-se como uma queda de pressão e volta: a pressão oscila com período 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s até o atrito amortecê-la. Fechar mais devagar que 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s deixa a onda de alívio voltar antes de a válvula fechar, e o surto é menor; por isso as válvulas grandes fecham devagar e os sistemas têm chaminés de equilíbrio.</p>
      <p class="hintline">Mostrado ${HM.slow}× mais devagar, sem atrito.</p>`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "Um surto de pressão subindo por uma adutora",
  },
];

export const PLATES = {
  plant: { text: `A água cai do reservatório pelo conduto forçado até a turbina e depois sai para o canal de fuga. O gerador fica no eixo da turbina.`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `A altura de queda é o desnível de uma superfície livre à outra. Cada metro dela vale ρg = ${f(PL.rho * M.G, 0)} J por metro cúbico de água.`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["um ano à plena carga", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `As pás são divididas em duas por uma aresta que separa o jato e desvia cada metade de volta.`,
    facts: () => [['buckets', PE.buckets], ["velocidade da pá u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `O bocal transforma toda a altura de queda em velocidade (ignorando sua pequena perda).`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `A curva desta bomba: a altura de carga que ela dá em cada vazão.`,
    facts: () => [["altura de carga com vazão nula", `${M.PUMP.H0} m`], ["a 0.05 m³/s", `${f(M.pumpH(0.05), 1)} m`], ["a 0.10 m³/s", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `A altura de carga que os tubos exigem: a elevação até o tanque de cima, mais perdas que crescem com Q².`,
    facts: () => [["elevação estática", `${M.SYS.z} m`], ["k (válvula aberta)", M.SYS.k], ["a 0.10 m³/s", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `Onde bomba e sistema concordam. Estrangular a vazão o move para cima na curva da bomba.`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["com k = 3000", `${f(M.operating(3000).Q, 3)} m³/s a ${f(M.operating(3000).H, 1)} m`]] },
  suction: { text: `A bomba fica acima do poço; a atmosfera empurra a água para cima pelo tubo de sucção até ela.`,
    facts: () => [["elevação (lição)", `${NP.lift} m`], ["perda na sucção", `${NP.loss} m`]] },
  margin: { text: `A barra azul é o NPSH disponível; a linha vermelha é o que a bomba exige. Suba a bomba e a barra diminui até ela cavitar.`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["NPSH_A a 4 m", `${f(NP.avail, 2)} m`], ["maior elevação segura", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `Uma longa adutora de aço de um reservatório até uma válvula. Antes de a válvula fechar, a água escoa a ${HM.V} m/s.`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `A linha vermelha é a variação da altura de carga ao longo do tubo. Atrás de cada frente, a água parou (ou inverteu); a frente leva a notícia a velocidade a.`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["período 4L/a", `${f(HM.period, 1)} s`]] },
};
