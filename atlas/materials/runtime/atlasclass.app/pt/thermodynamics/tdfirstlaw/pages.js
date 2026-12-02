// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Energia e a primeira lei", sub: "calor, trabalho e sistemas fechados",
    body: `
      <p class="lede">A energia não pode ser criada nem destruída, apenas transferida e transformada. Para um sistema, isso significa uma única contabilidade: toda a energia que entra, menos toda a que sai, é o que o sistema ganha. Essa é a <b>primeira lei da termodinâmica</b>.</p>
      <p>No cilindro, ${f(P.m, 3)} kg de ar são aquecidos de ${P.T1} K a ${P.T2} K sob um êmbolo com peso que o mantém a ${P.P} kPa. Entram ${f(M.Q12, 1)} kJ de calor. ${f(M.DU12, 1)} kJ deles ficam, como moléculas mais rápidas: a energia interna do ar aumenta. Os outros ${f(M.W12, 1)} kJ saem de novo como trabalho, levantando o êmbolo. No diagrama <i>P</i>–<i>V</i>, esse trabalho é a área sob o caminho.</p>
      <p>Este capítulo constrói a contabilidade para um <b>sistema fechado</b> (uma massa fixa): as formas que a energia assume, as duas maneiras pelas quais ela cruza uma fronteira, como calcular o trabalho de fronteira e os calores específicos que transformam variações de temperatura em variações de energia.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Calor que entra, trabalho que sai, energia armazenada",
  },
  {
    kicker: '3.1', title: "Formas de energia", sub: "cinética, potencial e interna",
    body: `
      <p class="lede">A energia total <i>E</i> de um sistema tem uma parte que podemos ver, o movimento e a altura do sistema como um todo, e uma parte que não podemos, a energia de suas moléculas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p>A <b>energia interna</b> <i>U</i> é a soma de todas as formas microscópicas: a translação, a rotação e a vibração das moléculas (energia sensível), as forças entre moléculas que uma mudança de fase vence (energia latente) e as ligações químicas e nucleares. Por unidade de massa, <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>. (Neste livro, <i>V</i> é a velocidade no termo de energia cinética e o volume nos demais; o contexto indica qual.)</p>
      <p><b>Exemplo.</b> Compare três mudanças em ${f(M.FORM.m, 1)} kg de água:</p>
      <ul><li>acelerá-la até ${M.FORM.V} m/s: EC = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>erguê-la ${M.FORM.z} m: EP = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>aquecê-la ${M.FORM.dT} K: Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ.</li></ul>
      <p>Movendo-se a ${M.FORM.V} m/s, tão rápido quanto um carro de corrida, a água carrega apenas tanta energia quanto aquecê-la ${f(M.KE_dT, 1)} K acrescentaria. É por isso que as variações de energia cinética e potencial costumam ser desprezadas na análise de engenharia, exceto onde as velocidades são altas, como em bocais e motores a jato (Capítulo 4).</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "Três quantidades de energia",
  },
  {
    kicker: '3.2', title: "Calor e trabalho", sub: "as únicas maneiras de a energia cruzar uma fronteira fechada",
    body: `
      <p class="lede">Em um sistema fechado, a energia pode cruzar a fronteira de exatamente duas maneiras. O <b>calor</b> <i>Q</i> é a energia transferida por causa de uma diferença de temperatura. O <b>trabalho</b> <i>W</i> é toda outra transferência: uma força ao longo de uma distância, um eixo girando, uma corrente elétrica.</p>
      <p>Ambos são <b>fenômenos de fronteira</b>: só existem enquanto cruzam. Um sistema contém energia, nunca “calor” ou “trabalho”. Ambos são também <b>funções de caminho</b>: quanto cruza depende do processo, e não apenas dos estados extremos, de modo que suas quantidades pequenas são escritas δ<i>Q</i>, δ<i>W</i>, e não d<i>Q</i>, d<i>W</i>.</p>
      <p>Convenção de sinais usada aqui, como na maioria dos textos de engenharia: <i>Q</i> é positivo quando <i>entra</i> no sistema e <i>W</i> é positivo quando realizado <i>pelo</i> sistema. (Os cursos de física costumam tomar <i>W</i> como o trabalho realizado <i>sobre</i> o sistema; a física é a mesma.) Na prática, o mais simples é escrever cada transferência com o seu sentido, <i>Q</i><sub>ent</sub>, <i>W</i><sub>sai</sub>, e mantê-las positivas.</p>
      <p>Formas comuns de trabalho: o trabalho de fronteira (próxima página), o trabalho de eixo <i>W</i><sub>sh</sub> = 2π<i>nT</i> para um torque <i>T</i> em <i>n</i> rotações, e o trabalho elétrico <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>. Um aquecedor dentro de um tanque realiza trabalho elétrico sobre o sistema; ele só conta como calor se o aquecedor estiver fora da fronteira.</p>
      <p><b>Exemplo.</b> Um tanque rígido de ar contém um aquecedor elétrico de ${M.TANK.heater} kW e uma roda de pás acionada a ${M.TANK.paddle * 1000} W. Ao longo de ${M.TANK.t} minutos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>Enquanto isso, ${M.TANK.Qout} kJ de calor escapam pelas paredes, porque o ar dentro fica mais quente que o ambiente. As paredes não se movem, então não há trabalho de fronteira.</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "Calor e trabalho cruzando uma fronteira",
  },
  {
    kicker: '3.3', title: "Trabalho de fronteira", sub: "a área sob a curva do processo",
    body: `
      <p class="lede">Quando um gás empurra um êmbolo por d<i>V</i> contra a pressão <i>P</i>, ele realiza o trabalho δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>. Em um processo de quase-equilíbrio,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>que é a área sob a curva do processo em um diagrama <i>P</i>–<i>V</i>. É positivo na expansão (trabalho realizado pelo gás) e negativo na compressão. Caminhos diferentes entre os mesmos dois estados delimitam áreas diferentes, e é por isso que o trabalho é uma função de caminho.</p>
      <p>Muitas expansões e compressões reais seguem um processo <b>politrópico</b>, <i>PV</i><sup><i>n</i></sup> = constante, com a integral resolvida de uma vez por todas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 é um gás ideal a temperatura constante (<i>PV</i> = <i>mRT</i>).</p>
      <p><b>Exemplo.</b> Um gás a ${M.BW.P1} kPa e ${f(M.BW.V1, 2)} m³ se expande até ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Mesmo início, mesmo volume final: quanto mais plano o caminho, mais trabalho. (kPa·m³ = kJ.)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "Três caminhos, três áreas",
  },
  {
    kicker: '3.4', title: "A primeira lei para um sistema fechado", sub: "Q − W = ΔE",
    body: `
      <p class="lede">A energia líquida que cruza a fronteira é igual à variação da energia do sistema:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>Aqui <i>Q</i> é o calor líquido que entra e <i>W</i> o trabalho líquido que sai. Para um sistema estacionário, ΔEC = ΔEP = 0 e a lei é <i>Q</i> − <i>W</i> = Δ<i>U</i>. Em um ciclo, o sistema termina onde começou, então Δ<i>E</i> = 0 e <i>Q</i><sub>líq</sub> = <i>W</i><sub>líq</sub>.</p>
      <p><b>Exemplo 1.</b> O tanque da página anterior: entram ${M.W_ELEC} + ${M.W_SHAFT} kJ de trabalho, saem ${M.TANK.Qout} kJ de calor, então Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ.</p>
      <p><b>Exemplo 2.</b> O cilindro: ${f(P.m, 3)} kg de ar a uma pressão constante de ${P.P} kPa, ${P.T1} K → ${P.T2} K, <i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K), <i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>A pressão constante, Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>, a variação da <b>entalpia</b> <i>H</i> = <i>U</i> + <i>PV</i>. Assim, o calor é simplesmente <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ: a mesma resposta em um só passo.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "O balanço de um processo",
  },
  {
    kicker: '3.5', title: "Calores específicos", sub: "c_v, c_p, e u e h dos gases ideais",
    body: `
      <p class="lede">O <b>calor específico</b> é a energia necessária para elevar 1 kg em 1 K, e depende de como o aquecimento é feito. A volume constante, toda a energia fica na substância, <i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>. A pressão constante, a substância também se expande e realiza trabalho, então precisa de mais, <i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>.</p>
      <p>Para um <b>gás ideal</b>, <i>u</i> e <i>h</i> dependem apenas da temperatura, e</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(com os calores específicos a uma temperatura média quando variam). Valores a 300 K, em kJ/(kg·K):</p>
      <table class="data"><tr><th>gás</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>Aqueça os mesmos ${f(P.m, 3)} kg de ar de ${P.T1} K a ${P.T2} K das duas maneiras: um tanque rígido precisa de <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ, o cilindro de <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ. A diferença, ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>, é o trabalho de fronteira. Ambos terminam com o mesmo Δ<i>U</i>, porque <i>u</i> depende apenas de <i>T</i>.</p>
      <p>O hélio monoatômico armazena energia apenas como translação, então seu <i>k</i> é 5/3; as moléculas do ar também giram, e seu <i>k</i> é 1.4.</p>
      <p><b>Líquidos e sólidos</b> são quase <b>incompressíveis</b>: <i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>, Δ<i>u</i> = <i>c</i>Δ<i>T</i> e Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>. O <i>c</i> da água é ${M.C_WATER} kJ/(kg·K).</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "Volume constante contra pressão constante",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg de ar: um sistema fechado. Sua energia interna depende apenas da temperatura.`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `O êmbolo com peso mantém o ar a ${P.P} kPa. À medida que o ar se expande, ele levanta o êmbolo: trabalho que sai.`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "O calor cruza o fundo do cilindro porque o fogão está mais quente que o ar (ou, na volta, mais frio).", facts: s => [["Q até agora", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "A primeira lei para o ar, a partir do estado 1: o calor que entra menos o trabalho que sai é a variação da energia interna.", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "Pressão constante: um caminho plano. O estado do ar desliza para a direita à medida que ele se expande e esquenta.", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "A área sob o caminho é o trabalho de fronteira, aqui P(V − V₁).", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `Um quilograma de água movendo-se a ${M.FORM.V} m/s.`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "As energias cinética e potencial da massa inteira são pequenas perto das variações de energia interna que o aquecimento traz.", facts: () => [["EC a 100 m/s", `${f(M.KE, 2)} kJ`], ["EP a 100 m de altura", `${f(M.PE, 2)} kJ`], ["ΔU para 10 K", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "Um tanque rígido de ar. Suas paredes não se movem, então não há trabalho de fronteira; mas o trabalho ainda pode entrar por um eixo ou por um fio.", facts: () => [["ΔU em 10 min", `${M.DU_TANK} kJ`]] },
  paddle: { text: "Uma roda de pás agitando o ar: trabalho de eixo que entra, e que o atrito transforma em energia interna.", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["em 10 min", `${M.W_SHAFT} kJ`]] },
  heater: { text: "Uma resistência de aquecimento dentro da fronteira: a corrente que cruza a fronteira é trabalho elétrico, não calor.", facts: () => [['power', `${M.TANK.heater} kW`], ["em 10 min", `${M.W_ELEC} kJ`]] },
  works: { text: "As duas setas são trabalho cruzando a fronteira para dentro do sistema.", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "Calor saindo pelas paredes para o ambiente mais frio.", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "Energia que entra menos energia que sai ao longo de dez minutos: a variação da energia interna do ar.", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "Três expansões do mesmo estado ao mesmo volume final: n = 0 (plana), n = 1 e n = 1.3 (mais inclinada). Cada uma termina em uma pressão diferente.", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "O caminho percorrido e a área sob ele até agora.", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["W_b até agora", kJ(M.bwWork(p, M.bwU(s.c)))], ["W_b no total", kJ(p.W)]]; } },
  rigid: { text: "Ar aquecido em um tanque rígido: sem trabalho, então cada quilojoule de calor vai para a energia interna.", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "Ar aquecido sob um êmbolo livre: o mesmo aumento de energia interna, mais o trabalho de empurrar o êmbolo para cima.", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "O peso mantém a pressão constante.", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "Calor fornecido a cada um, o bastante para levar ambos de 300 K à mesma temperatura.", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "O calor de que cada um precisa. A barra de pressão constante é mais alta pelo trabalho realizado, mRΔT.", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
