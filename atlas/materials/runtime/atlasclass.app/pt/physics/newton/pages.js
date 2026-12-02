// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "força aplicada (N)", ylabel: "atrito (N)", cursor: 'friction', label: "Atrito versus força aplicada",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "estático: f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "cinético: μc·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Leis de Newton", sub: "o que muda o movimento",
    body: `
      <p class="lede">A cinemática descreveu o movimento. A dinâmica o explica: uma <b>força</b> é um empurrão ou um puxão, e as forças são o que muda o movimento.</p>
      <p>Uma força é um vetor, desenhado como uma seta a partir do centro do objeto. 1 newton é a força que dá a 1 kg uma aceleração de 1 m/s². Este bloco de ${f(M.M1, 1)} kg sofre duas:</p>
      <table class="data">
        <tr><th>força</th><th>símbolo</th><th>aqui</th></tr>
        <tr><td>peso (gravidade)</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N para baixo</td></tr>
        <tr><td>normal (a superfície)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N para cima</td></tr>
        <tr><td>tração (um fio)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>atrito</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>arrasto (ar)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>Comece sempre desenhando um <b>diagrama de corpo livre</b>: o objeto como um ponto e cada força sobre ele como uma seta. Clique no bloco para vê-lo.</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "Um bloco em repouso",
  },
  {
    kicker: '2.1', title: "Tração", sub: "um fio só pode puxar",
    body: `
      <p class="lede">A <b>tração</b> <i>T</i> é o puxão de um fio ou corda, ao longo do fio. Um fio pode puxar, nunca empurrar.</p>
      <p>À esquerda, o bloco de ${f(M.M1, 1)} kg está pendurado por um fio. Ele está em equilíbrio, então <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N.</p>
      <p>À direita, dois fios dividem a carga. Só as partes verticais sustentam o bloco, então 2<i>T</i> sen θ = <i>mg</i> e</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>Conforme os fios ficam mais esticados, θ diminui e a tração aumenta: ${f(M.tension2(70), 1)} N a 70°, ${f(M.tension2(30), 1)} N a 30°, ${f(M.tension2(20), 1)} N a 20°. Por isso um varal nunca pode ficar perfeitamente esticado. As partes horizontais se cancelam.</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "ângulo do fio θ (°)", ylabel: "tração em cada fio (N)", cursor: 'tension', label: "Tração em função do ângulo do fio",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">Clique nos fios para dividir cada tração em componentes.</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "Um fio, depois dois",
  },
  {
    kicker: '2.2', title: "A primeira lei", sub: "inércia",
    body: `
      <p class="lede">Um objeto em repouso permanece em repouso, e um objeto em movimento retilíneo mantém a mesma velocidade, a menos que uma <b>força resultante</b> não nula atue sobre ele.</p>
      <p>Este bloco desliza sobre uma superfície sem atrito a ${f(M.V_GLIDE, 1)} m/s. Seu peso e a força normal se cancelam, então Σ<i>F</i> = 0 e nada altera seu movimento. As imagens estroboscópicas são igualmente espaçadas.</p>
      <p><b>Equilíbrio</b> significa Σ<i>F</i> = 0. Isso inclui se mover com velocidade constante, não só estar em repouso. Nada é necessário para <i>manter</i> o movimento.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "tempo (s)", ylabel: "posição (m)", label: "Posição em função do tempo: uma reta", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Velocidade constante, força resultante nula",
  },
  {
    kicker: '2.3', title: "Voo nivelado", sub: "em movimento, mas em equilíbrio",
    body: `
      <p class="lede">Um avião de ${M.PLANE.m} kg em cruzeiro a ${M.PLANE.v} m/s constantes, em voo nivelado e em linha reta. Sua velocidade não muda, então, pela primeira lei, a força resultante é nula.</p>
      <table class="data">
        <tr><td>sustentação (para cima, das asas)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>peso (para baixo)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>empuxo (para a frente, da hélice)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>arrasto</b> (para trás, do ar)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p>O <b>arrasto</b> é a força que um fluido exerce contra o movimento através dele. Ele cresce com a velocidade, aproximadamente como ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)} (<i>D</i> o coeficiente de arrasto, <i>A</i> a área voltada para o escoamento). O motor não precisa manter o avião em movimento; ele precisa cancelar o arrasto.</p>
      <p class="hintline">Aqui as setas são desenhadas a ${(KN_SCALE * 100).toFixed(0)} cm por quilonewton.</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "Sustentação = peso, empuxo = arrasto",
  },
  {
    kicker: '2.4', title: "A segunda lei", sub: "ΣF = ma",
    body: `
      <p class="lede">Uma força resultante causa uma aceleração na sua direção, de módulo ${tex.inline(String.raw`\frac{\Sigma F}{m}`)}.</p>
      <p>Os dois blocos recebem o mesmo empurrão de ${f(M.PUSH, 1)} N em uma superfície sem atrito. O bloco de ${f(M.M1, 1)} kg acelera a ${f(M.A1, 1)} m/s². O bloco de ${f(M.M2, 1)} kg, com o dobro da massa, recebe metade: ${f(M.A2, 1)} m/s².</p>
      <p>Mais força, mais aceleração. Mais massa, menos aceleração.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "força resultante (N)", ylabel: "aceleração (m/s²)", label: "Aceleração em função da força resultante para 2 kg e 4 kg", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "A mesma força de 6.0 N sobre 2 kg e sobre 4 kg",
  },
  {
    kicker: '2.5', title: "O que empurra um carro?", sub: "a estrada empurra",
    body: `
      <p class="lede">O motor gira as rodas, mas o motor faz parte do carro, e nada pode empurrar a si mesmo. A força para a frente sobre o carro vem da <b>estrada</b>: o atrito estático nos pneus.</p>
      <p>Os pneus empurram a estrada para trás. Pela terceira lei, a estrada empurra os pneus para a frente, aqui com ${f(M.CAR.F / 1000, 1)} kN. O pneu não desliza, então esse atrito é <i>estático</i>, mesmo com o carro em movimento.</p>
      <p>O arrasto do ar empurra para trás e cresce com <i>v</i>²: apenas ${f(M.car(M.CAR.run).D, 0)} N a ${f(M.car(M.CAR.run).v, 1)} m/s, mas ${f(M.CAR.k * 30 * 30, 0)} N em velocidade de rodovia (30 m/s). A força resultante, e portanto a aceleração, diminui conforme o carro ganha velocidade.</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "tempo (s)", ylabel: "velocidade (m/s)", cursor: 'car', label: "Velocidade do carro em função do tempo",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">Setas: ${(KN_SCALE * 100).toFixed(0)} cm por quilonewton.</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Atrito para a frente, arrasto para trás",
  },
  {
    kicker: '2.6', title: "Atrito", sub: "estático, depois cinético",
    body: `
      <p class="lede">Em um piso áspero, o empurrão cresce de forma constante, ${f(M.RAMP, 1)} N a cada segundo. No início o bloco não se move: o <b>atrito estático</b> equilibra exatamente o empurrão.</p>
      <p>O atrito estático tem um limite, μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N. Empurre mais forte e o bloco se solta. O <b>atrito cinético</b> assume então um valor menor e constante, μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N, seja qual for o empurrão. A seta vermelha, a força resultante, só aparece quando o empurrão vence.</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "Uma força crescente sobre um piso áspero",
  },
  {
    kicker: '2.7', title: "A terceira lei", sub: "as forças vêm em pares",
    body: `
      <p class="lede">Se A empurra B, B empurra A com uma força de mesmo módulo e sentido oposto, no mesmo instante.</p>
      <p>Um empurrão de ${f(M.PUSH, 1)} N move os dois blocos juntos a ${f(M.A_PAIR, 1)} m/s². Para dar a B (${f(M.M2, 1)} kg) essa aceleração, A precisa empurrá-lo com ${f(M.CONTACT, 1)} N. B empurra A de volta com ${f(M.CONTACT, 1)} N, então a força resultante sobre A é ${f(M.PUSH - M.CONTACT, 1)} N, que é exatamente ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s².</p>
      <p>As duas forças de um par atuam em <b>objetos diferentes</b>, por isso nunca se cancelam. Peso e força normal <i>não</i> formam um par: ambas atuam no mesmo bloco. O par do peso do bloco é o bloco puxando a Terra para cima.</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A empurra B, B empurra A",
  },

  {
    kicker: '2.8', title: "Escolhendo um sistema", sub: "as forças internas se cancelam",
    body: `
      <p class="lede">Trace uma fronteira em torno de quaisquer objetos e chame-os de <b>sistema</b>. Forças entre coisas dentro dele são <b>internas</b>. Forças de qualquer coisa de fora são <b>externas</b>.</p>
      <p>A patinadora A (${TG.mA} kg) e o patinador B (${TG.mB} kg) estão em gelo sem atrito e puxam uma corda leve. A corda puxa cada um com ${TG.T} N, então A acelera a ${f(TG.aA, 1)} m/s² e B a ${f(TG.aB, 1)} m/s², um em direção ao outro.</p>
      <p>Tome os patinadores + a corda como o sistema. As trações são internas e formam pares iguais e opostos, então somam zero. O peso e a força normal são externos, mas se cancelam. O sistema como um todo não pode acelerar. Seu <b>centro de massa</b> fica parado:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>no início</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>após ${f(TG.run, 2)} s</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>O patinador mais leve percorre mais gelo, ${f(M.tug(TG.run).xA - TG.xA0, 1)} m contra ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m, exatamente na razão que mantém <i>x</i><sub>cm</sub> fixo. Se eles estivessem deslizando juntos, <i>x</i><sub>cm</sub> continuaria deslizando com a mesma velocidade.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "tempo (s)", ylabel: "posição (m)", cursor: 'tug', label: "Posições dos dois patinadores e do centro de massa em função do tempo",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">Setas aqui: ${(TUG_SCALE * 100).toFixed(1)} cm por newton. Clique nos patinadores para ver a fronteira do sistema.</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "Puxando uma corda no gelo",
  },
  {
    kicker: '2.9', title: "O centro de massa acelera", sub: "ΣF_ext = M a_cm",
    body: `
      <p class="lede">Escreva <i>F</i> = <i>ma</i> para cada parte de um sistema e some tudo. As forças internas se cancelam em pares, e o que sobra é a segunda lei para o sistema inteiro:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>Um bloco de ${f(BD.m, 1)} kg repousa sobre uma tábua de ${f(BD.Mb, 1)} kg no gelo, e uma corda puxa a tábua com ${BD.F} N. Isso é mais do que o atrito estático consegue suportar (μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N), então o bloco escorrega. O atrito cinético, ${f(BD.f)} N, arrasta o bloco para a frente e a tábua para trás.</p>
      <table class="data">
        <tr><td>bloco: ${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>tábua: ${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>sistema</b>: ${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>Confira: ${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}. O atrito nunca influenciou <i>a</i><sub>cm</sub>. Puxe uma toalha de mesa debaixo dos pratos e acontece o mesmo: o atrito é a única coisa que arrasta os pratos, e só pode dar a eles μ<i>g</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "tempo (s)", ylabel: "velocidade (m/s)", cursor: 'board', label: "Velocidade do bloco, da tábua e do centro de massa em função do tempo",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">Setas: ${(F_SCALE * 100).toFixed(0)} cm por newton. Clique para levantar o bloco e ver o par de atrito.</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "Uma tábua puxada de baixo de um bloco",
  },
  {
    kicker: '2.10', title: "O plano inclinado", sub: "incline os eixos",
    body: `
      <p class="lede">Em um plano inclinado, meça ao longo dele e perpendicularmente a ele. Assim o peso se divide em duas componentes.</p>
      <table class="data">
        <tr><td>ao longo do plano</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>contra o plano</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>Nada acelera contra o plano, então a força normal cancela a segunda componente: <i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N. Sobra apenas a componente ao longo do plano: <i>a</i> = <i>g</i> sen θ = ${f(M.A_INC)} m/s².</p>
      <p>Com atrito, o bloco desliza com velocidade constante quando tg θ = μ<sub>k</sub>. Para μ<sub>k</sub> = ${f(M.MU_K)}, isso dá ${f(M.critical(M.MU_K), 1)}°.</p>
      <p class="hintline">Clique no bloco para decompor o peso.</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `Uma rampa de ${M.THETA_DEG}°`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "Arrasto proporcional a v", sub: "velocidade terminal",
    body: `
      <p class="lede">O arrasto aponta contra a velocidade e cresce com ela. Para objetos pequenos e lentos em fluidos viscosos, ele é simplesmente proporcional à velocidade: <i>F</i><sub>d</sub> = −<i>bv</i>.</p>
      <p>Uma bola de ${f(DR.m, 2)} kg com <i>b</i> = ${f(DR.b)} kg/s é solta do repouso. Tome o sentido para baixo como positivo:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>No início, <i>v</i> = 0 e <i>a</i> = <i>g</i>. O arrasto aumenta conforme a bola acelera, então a força resultante diminui. Quando <i>bv</i> = <i>mg</i>, ela é nula: é a <b>velocidade terminal</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)}. Separe as variáveis, com ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>Aqui τ = ${f(DR.tau)} s. Após um τ, a bola atinge ${tex.inline(String.raw`1 - \frac{1}{e}`)} = 63.2% de <i>v</i><sub>t</sub>; após 3τ, 95%; após 5τ, 99.3%. Ela nunca chega exatamente lá.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "tempo (s)", ylabel: "velocidade (m/s)", cursor: 'drag', label: "Velocidade em função do tempo, aproximando-se da velocidade terminal",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `63.2% em τ = ${f(DR.tau, 1)} s`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "tempo (s)", ylabel: "força (N)", cursor: 'dragF', label: "Arrasto e peso em função do tempo",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "peso <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "arrasto <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">Setas aqui: ${(DRAG_SCALE * 100).toFixed(0)} cm por newton. Clique na bola para ver seu diagrama de corpo livre ao vivo.</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Uma bola caindo com arrasto −bv",
  },
  {
    kicker: "2.12 · AP Physics C", title: "Fluidos reais", sub: "posição e qual lei de arrasto",
    body: `
      <p class="lede">Integre mais uma vez para obter a posição de queda:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>Após alguns τ, isso vale <i>v</i><sub>t</sub>(<i>t</i> − τ): a bola cai como se estivesse o tempo todo a <i>v</i><sub>t</sub>, mas tivesse começado τ atrasada (tracejado abaixo).</p>
      <p>O arrasto linear vale para objetos pequenos e lentos em fluidos viscosos. Objetos grandes ou rápidos empurram o fluido para os lados, e o arrasto cresce como <i>kv</i>², como o do carro na página 2.5. Então ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}.</p>
      <table class="data">
        <tr><th>em queda</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>arrasto</th></tr>
        <tr><td>gotícula de neblina, 20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>esfera de aço no mel, 10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>gota de chuva, 2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>Para a gota de chuva, <i>bv</i> preveria ${f(M.drop(1e-3).vLin, 0)} m/s. Na realidade ela cai a cerca de 6.5 m/s, como <i>kv</i>² indica.</p>
      <p>A esfera de aço no mel (desenhada 10× maior que o tamanho real) também sofre empuxo <i>B</i>, então <i>mg</i> passa a ser <i>mg</i> − <i>B</i> e ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}. Com τ de apenas ${f(HN.tau * 1000, 1)} ms, ela atinge a velocidade terminal em uma fração de milímetro, e parece afundar de modo constante desde o início.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "tempo (s)", ylabel: "distância percorrida na queda (m)", label: "Distância de queda em função do tempo, com sua assíntota",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "tempo (s)", ylabel: "velocidade (m/s), mesma v_t", label: "Arrasto linear e quadrático, mesma velocidade terminal",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p><i>kv</i>² é mais fraco que <i>bv</i> abaixo de <i>v</i><sub>t</sub>, então, com a mesma <i>v</i><sub>t</sub>, ele chega perto mais cedo: ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}% em <i>t</i> = τ, não 63%.</p>
      <p class="hintline">Setas aqui: ${HONEY_SCALE} m por newton. Clique na bola para ver suas forças.</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "Uma esfera de aço afundando no mel",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `A caixa clara é o sistema: os dois patinadores e a corda. A tração em A e a tração em B são internas; são iguais e opostas, então somam zero. O peso de cada patinador é anulado pela força normal do gelo. Sem força externa resultante, o centro de massa (o disco dividido em quartos) não pode se mover.`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["interna: T em A + T em B", `${TG.T} − ${TG.T} = 0 N`], ["externas: ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `Separado, o par de atrito aparece: a prancha puxa o bloco para a frente, o bloco puxa a prancha para trás, ${f(BD.f)} N cada. No sistema bloco + prancha, elas se anulam. Só a força F é externa, então o centro de massa acelera com F/M, entre as acelerações do bloco e da prancha.`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>prancha</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>bloco</sub>, v<sub>prancha</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `A bola se reduz ao seu diagrama de corpo livre: peso para baixo, arrasto para cima. O arrasto é bv, então cresce com a velocidade até igualar o peso, e a força resultante (vermelha) vai desaparecendo. A aceleração é g e<sup>−t/τ</sup>: máxima no início, nula na velocidade terminal.`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["velocidade v", `${f(r.v)} m/s = ${(100 * r.v / DR.vt).toFixed(1)}% de v<sub>t</sub>`], ["arrasto bv", `${f(r.D)} N`], ["peso mg", `${f(DR.W)} N`], ["força resultante, a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `Três forças, já equilibradas: peso para baixo; arrasto e empuxo para cima. A bola está na velocidade terminal, então as imagens estroboscópicas são igualmente espaçadas. O arrasto aqui é linear porque o número de Reynolds ρvd/η, que compara o empurrão no fluido com sua viscosidade, é muito menor que 1.`,
    facts: () => [["peso mg", `${f(HN.W * 1000, 1)} mN`], ["empuxo B", `${f(HN.B * 1000, 1)} mN`], ["arrasto bv<sub>t</sub> (b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["força resultante", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["número de Reynolds", f(HN.Re, 3)]] },
  tension: { text: `Cada tração se divide em uma parte horizontal e uma vertical (cinza). As partes horizontais são iguais e opostas, então se anulam. As duas partes verticais somam o peso. Quanto mais retos os fios, menor cada parte vertical, e maior precisa ser a tração.`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["ângulo θ", `${th.toFixed(1)}°`], ["cada tração T", `${f(T)} N`], ["componente vertical T sen θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["componente horizontal T cos θ", `${f(T * Math.cos(r))} N, se anulando`]]; } },
  plane: { text: `Quatro forças, dois pares equilibrados. Note que não são pares da terceira lei: as quatro atuam no avião. Sustentação e peso se equilibram porque o avião não está subindo nem descendo; empuxo e arrasto se equilibram porque sua velocidade não está mudando.`,
    facts: () => [["sustentação − peso", "0 N"], ["empuxo − arrasto", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s, constante`]] },
  car: { text: `O peso e a força normal se anulam. Na horizontal há duas forças: o atrito estático da estrada, para a frente, e o arrasto do ar, para trás. A diferença entre elas é a força resultante (vermelha).`,
    facts: s => { const c = M.car(s.car.t); return [["atrito da estrada (para a frente)", `${f(M.CAR.F)} N`], ["arrasto do ar (para trás)", `${f(c.D)} N`], ["força resultante", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `O bloco se reduz a um ponto, restando apenas as forças sobre ele: seu diagrama de corpo livre. Duas forças iguais e opostas, então a força resultante é nula e ele permanece em repouso.`,
    facts: () => [["peso F<sub>g</sub>", `${f(M.W1)} N para baixo`], ["normal F<sub>N</sub>", `${f(M.FN)} N para cima`], ["força resultante", "0 N"]] },
  glide: { text: `O diagrama de corpo livre é o mesmo do bloco em repouso. Σ<i>F</i> = 0 não significa “parado”. Significa “velocidade não muda”.`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s, constante`], ["força resultante", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `As setas vermelhas são a força resultante em cada bloco: os mesmos 6.0 N. Divida pela massa de cada um para obter a aceleração.`,
    facts: s => [["2.0 kg: a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg: a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `As quatro forças sobre o bloco, ao vivo. Para cima e para baixo se anulam. Na horizontal, o atrito iguala o empurrão até que ele passe de ${f(M.F_SMAX)} N. Depois disso, o atrito cai para ${f(M.F_K)} N e a diferença acelera o bloco.`,
    facts: s => { const r = M.friction(s.friction.t); return [["empurrão F<sub>apl</sub>", `${f(r.F)} N`], [`atrito (${r.kind})`, `${f(r.f)} N`], ["força resultante", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `Separado por um instante, o par fica fácil de ver: A empurra B para a frente com ${f(M.CONTACT, 1)} N e B empurra A para trás com ${f(M.CONTACT, 1)} N. Mesmo módulo, sentidos opostos, em blocos diferentes.`,
    facts: () => [["F sobre A (empurrão externo)", `${f(M.PUSH, 1)} N →`], ["F<sub>B sobre A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A sobre B</sub>", `${f(M.CONTACT, 1)} N →`], ["ambos aceleram com", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `O peso (para baixo) é substituído por suas duas componentes ao longo dos eixos inclinados. A força normal anula a componente contra o plano. A componente ao longo do plano é a força resultante, então o bloco acelera descendo a rampa.`,
    facts: () => [["mg sen θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sen θ", `${f(M.A_INC)} m/s²`]] },
};
