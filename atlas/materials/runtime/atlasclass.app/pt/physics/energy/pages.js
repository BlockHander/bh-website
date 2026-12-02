// Chapter 4, page by page (after the AP Physics 1 organizer, Unit 5). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC, BAR_COLORS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const ST = STATIONS;
const INK = COLOR.ink, BLUE = COLOR.blue, AMBER = COLOR.amberDark, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1, h = H) => P.t + (1 - (y - y0) / (y1 - y0)) * (h - P.t - P.b) };   // h: a chart may be shorter
function chart({ x0, x1, y0, y1, h: H = 170, series, xlabel, ylabel, marks = [], cursors = [], label, under = '', zero = false }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1, H);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// live energy bars on the left page (the pendulum): heights set in main.js
export const BARS = { x: 70, w: 64, gap: 46, base: 150, top: 20 };
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Gráfico de barras de energia, ao vivo">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.top}" y2="${BARS.top}"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${f(Emax)} J</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  pull: { x0: 0, x1: 3.2, y0: 0, y1: 70 },
  toss: { x0: 0, x1: 1.25, y0: -10, y1: 10 },
  car: { x0: 0, x1: 8, y0: 0, y1: 25 },
  drop: { x0: 0, x1: 3, y0: 0, y1: 16 },
  spring: { x0: 0, x1: 0.5, y0: 0, y1: 25 },
  slide: { x0: 0, x1: 2.2, y0: 0, y1: 18 },
  lift: { x0: 0, x1: 4.2, y0: 0, y1: 250 },
  push: { x0: 0, x1: 4, y0: 0, y1: 20, h: 140 },
  beadU: { x0: 0, x1: 6, y0: 0, y1: 4, h: 125 },
  beadF: { x0: 0, x1: 6, y0: -2, y1: 2, h: 110 },
  bondU: { x0: 0.13, x1: 0.34, y0: -1.2, y1: 0.4, h: 135 },
};
const P0 = M.pull(M.PULL.run), XS = M.SPRING.xmax;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Trabalho", sub: "uma força ao longo de uma distância",
    body: `
      <p class="lede">O <b>trabalho</b> é a energia transferida para um objeto, ou retirada dele, por uma força. Uma força só realiza trabalho se o objeto se move enquanto ela age.</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ é o ângulo entre a força e o deslocamento. O trabalho é medido em joules: 1 J é 1 N atuando ao longo de 1 m.</p>
      <p>Uma corda puxa esta caixa de ${f(M.PULL.m, 1)} kg com ${f(M.PULL.F, 0)} N a ${M.PULL.deg}° sobre um piso sem atrito. Só <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N aponta ao longo do movimento. <i>F</i> sen θ = ${f(M.PULL.Fy, 1)} N puxa na direção transversal e não realiza trabalho. Ao longo de ${f(P0.x)} m, a corda realiza ${f(P0.W, 1)} J, menos que os ${f(M.PULL.F * P0.x, 1)} J de um puxão horizontal.</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "deslocamento Δx (m)", ylabel: "trabalho da corda (J)", cursors: [['pull']], label: "Trabalho em função do deslocamento",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">Clique na caixa para decompor a força. Setas: ${SC.pull.F * 100} cm por newton.</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "Uma força a 30°",
  },
  {
    kicker: '4.1', title: "Trabalho positivo e negativo", sub: "a favor do movimento ou contra ele",
    body: `
      <p class="lede">Uma força no sentido do movimento (θ &lt; 90°) realiza trabalho <b>positivo</b>: o objeto ganha energia cinética. Uma força contrária ao movimento (θ &gt; 90°) realiza trabalho <b>negativo</b>: o objeto perde energia cinética.</p>
      <p>Uma bola de ${f(M.TOSS.m)} kg lançada para cima a ${f(M.TOSS.v0, 1)} m/s: na subida, a gravidade é oposta ao movimento (θ = 180°) e realiza ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J de trabalho até o topo, onde a bola para. Na descida (θ = 0°), a gravidade devolve os ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J. As barras se somam: <i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>.</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "tempo (s)", ylabel: "energia (J)", cursors: [['tossK', BLUE], ['tossW']], label: "Energia cinética e trabalho da gravidade em função do tempo",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "trabalho da gravidade"] }] })}</div>
      <p class="hintline">Setas: <b>v</b> ${SC.toss.v * 100} cm por m/s, <i>F</i><sub>g</sub> ${SC.toss.F * 100} cm/N. Barras: ${SC.toss.E * 100} cm/J.</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "Subindo contra a gravidade, descendo a favor dela",
  },
  {
    kicker: '4.2', title: "Forças que não realizam trabalho", sub: "perpendicular ao movimento",
    body: `
      <p class="lede">Uma força a 90° do deslocamento não realiza trabalho, porque cos 90° = 0. Ela pode mudar a direção do movimento, mas nunca a velocidade escalar.</p>
      <p>Uma bola de ${f(M.WHIRL.m)} kg presa a um fio de ${f(M.WHIRL.r, 1)} m gira sobre uma mesa lisa a ${f(M.WHIRL.v, 1)} m/s. O fio a puxa para o centro com <i>T</i> = ${f(M.WHIRL.T, 1)} N, sempre perpendicular à velocidade. A energia cinética permanece ${f(M.WHIRL.K)} J.</p>
      <p>Um satélite em órbita circular é igual: a gravidade aponta para o planeta, perpendicular à velocidade, então não realiza trabalho sobre ele. O mesmo vale para a força normal em um piso horizontal.</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "ângulo θ (°)", ylabel: "trabalho de 10 N ao longo de 1 m (J)", label: "Trabalho em função do ângulo",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "zero a 90°", 8, -8]] })}</div>
      <p class="hintline">Clique na bola para ver instantes anteriores. <b>v</b>: ${SC.whirl.v * 100} cm por m/s; <i>T</i>: ${SC.whirl.F * 100} cm/N.</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Tração perpendicular à velocidade",
  },
  {
    kicker: '4.3', title: "Energia cinética", sub: "o teorema trabalho-energia",
    body: `
      <p class="lede">A <b>energia cinética</b> é a energia do movimento, ${tex.inline(String.raw`K = \tfrac12 mv^2`)}. É uma grandeza escalar, em joules, e nunca é negativa.</p>
      <p>O <b>teorema trabalho–energia</b>: o trabalho total é igual à variação da energia cinética.</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>A estrada empurra este carro de ${M.CAR.m} kg para a frente com ${f(M.CAR.F / 1000, 1)} kN (resistência do ar desprezada). Depois de ${f(M.car(M.CAR.run).x)} m, ela realizou ${f(M.car(M.CAR.run).Wnet / 1000)} kJ de trabalho, e o carro se move a ${f(M.car(M.CAR.run).v, 1)} m/s: ${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}. As duas barras crescem juntas.</p>
      <div class="charts">${chart({ ...R.car, xlabel: "distância (m)", ylabel: "K = W_res (kJ)", cursors: [['car', BLUE]], label: "Energia cinética em função da distância",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "inclinação = F = 3.0 kN"] }] })}</div>
      <p class="hintline">Clique no carro: o peso e a normal não realizam trabalho. Setas: 25 cm por kN. Barras: 7.5 cm por kJ.</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Entra trabalho resultante, sai energia cinética",
  },
  {
    kicker: '4.4', title: "Energia potencial gravitacional", sub: "energia da altura",
    body: `
      <p class="lede">A <b>energia potencial</b> é a energia armazenada que depende da posição. Perto da superfície da Terra,</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>com Δ<i>y</i> medido a partir do ponto que você escolher como <i>U</i><sub>g</sub> = 0. Ela é igual ao menor trabalho necessário para erguer o objeto até lá contra a gravidade.</p>
      <p>Esta bola de ${f(M.DROP.m)} kg é solta de ${f(M.DROP.h, 1)} m: <i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J, <i>K</i> = 0. Durante a queda, <i>U</i><sub>g</sub> se transforma em <i>K</i>; logo antes de chegar ao chão, <i>K</i> = ${f(M.DROP.E, 1)} J, então <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s. Quando solta de uma altura, <i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>.</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "altura acima do solo (m)", ylabel: "energia (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "Energia potencial e cinética em função da altura",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">Clique na bola para mover o zero. Barras: ${SC.drop.E * 100} cm por joule.</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "A altura vira velocidade",
  },
  {
    kicker: '4.5', title: "Energia potencial elástica", sub: "Lei de Hooke",
    body: `
      <p class="lede">Uma mola empurra de volta para o comprimento natural, com mais força quanto mais é comprimida ou esticada.</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>oposta a Δx; <i>k</i> em N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>energia armazenada</td></tr></table>
      <p>Com <i>k</i> = ${M.SPRING.k} N/m, o bloco de ${f(M.SPRING.m, 1)} kg (<i>K</i> = ${f(M.SPRING.E, 1)} J) para em Δ<i>x</i> = ${f(XS)} m: todos os ${f(M.SPRING.E, 1)} J ficam armazenados e depois são devolvidos. O trabalho é a <b>área sob o gráfico força–deslocamento</b>; sob <i>kx</i> ela é um triângulo, ${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}.</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "compressão Δx (m)", ylabel: "força elástica (N)", cursors: [['spring']], label: "Força da mola em função da compressão, com a área sombreada igual à energia armazenada",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">Sem atrito. Setas: ${SC.spring.F * 100} cm/N. Barras: ${SC.spring.E * 100} cm/J.</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Comprimindo uma mola",
  },
  {
    kicker: "4.6 · AP Physics C", title: "Trabalho de uma força variável", sub: "a área sob F(x)",
    body: `
      <p class="lede">Quando a força varia ao longo do caminho, divida o percurso em faixas finas, some <i>F</i>Δ<i>x</i> de cada uma e deixe as faixas ficarem cada vez menores. A soma se torna a <b>área sob o gráfico de F(x)</b>:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>Um caixote de ${f(M.PUSH.m, 1)} kg sobre um piso liso recebe ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)}, ${M.PUSH.F0} N diminuindo até 0 em <i>L</i> = ${f(M.PUSH.L, 1)} m. Integrando, ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)}, tudo isso em energia cinética.</p>
      <div class="charts">${chart({ ...R.push, xlabel: "posição x (m)", ylabel: "força F(x) (N)", cursors: [['push']], label: "Empurrão em função da posição, com a área até o caixote sombreada e seis faixas destacadas",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 faixas (tracejadas) ${f(M.pushStrips(6))} J; 64 faixas ${f(M.pushStrips(64), 3)} J. ${SC.push.F * 100} cm/N.</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "O trabalho é a área sob F(x)",
  },
  {
    kicker: '4.7', title: "Conservação da energia", sub: "a energia mecânica permanece constante",
    body: `
      <p class="lede">A energia mecânica, <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub>, permanece a mesma quando não há atrito nem resistência do ar.</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>Um pêndulo de ${f(M.PEND.m, 1)} kg preso a um fio de ${f(M.PEND.L, 1)} m é solto a ${M.PEND.deg0}°. Nas extremidades, toda a energia é <i>U</i><sub>g</sub>, ${f(M.PEND.E)} J. No ponto mais baixo, toda ela é <i>K</i>, com ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s. O fio puxa perpendicularmente ao movimento e não realiza trabalho. Dica: encontre primeiro os termos nulos (<i>v</i> = 0 nas extremidades, Δ<i>y</i> = 0 embaixo).</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">Clique no pêndulo para decompor o peso. Setas: ${SC.pendulum.F * 100} cm/N. Barras: ${SC.pendulum.E * 100} cm/J.</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K e U se alternam",
  },
  {
    kicker: "4.8 · AP Physics C", title: "Força a partir da energia potencial", sub: "menos a inclinação de U",
    body: `
      <p class="lede">Como ${tex.inline(String.raw`dW = F\,dx = -dU`)}, uma força conservativa é <b>menos a inclinação</b> de <i>U</i>(<i>x</i>): ela aponta ladeira abaixo e é zero onde <i>U</i> é constante.</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>Uma conta de ${f(M.BEAD.m)} kg em um fio liso, com <i>x</i> medido ao longo dele: <i>U</i> = <i>mgh</i>(<i>x</i>).</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "x ao longo do fio (m)", ylabel: "U (J) e sua tangente", cursors: [['beadU']], label: "Energia potencial ao longo do fio, com a tangente na posição da conta",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "x ao longo do fio (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "Força ao longo do fio",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">Clique na conta para ver a tangente. ${SC.bead.F * 100} cm/N.</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "Ladeira abaixo no gráfico de U",
  },
  {
    kicker: "4.9 · AP Physics C", title: "Diagramas de energia", sub: "pontos de retorno e equilíbrio",
    body: `
      <p class="lede">Trace uma reta na energia total <i>E</i>: a diferença acima de <i>U</i>(<i>x</i>) é <i>K</i>. A partícula volta nos <b>pontos de retorno</b>, onde <i>U</i> = <i>E</i>.</p>
      <table class="data eqs"><tr><td>estável</td><td>U mínimo, ${tex.inline(String.raw`U'' > 0`)}: F empurra de volta</td></tr><tr><td>instável</td><td>U máximo, ${tex.inline(String.raw`U'' < 0`)}: F empurra para longe (morro)</td></tr><tr><td>neutro</td><td>U constante: sem força (extremo direito do fio)</td></tr></table>
      <p>Um átomo leve ligado a um pesado, com <i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV. Perto do fundo, o poço age como uma mola, <i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "separação r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "Energia potencial da ligação com a linha da energia total e os pontos de retorno",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">Desenhado com 0.1 nm = 1 m, <i>F</i> ${SC.bond.F * 100} cm/nN, ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()}× mais lento.</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "Uma partícula em um poço",
  },
  {
    kicker: '4.10', title: "Quando não se conserva", sub: "o atrito transforma energia em calor",
    body: `
      <p class="lede">O atrito e a resistência do ar são forças <b>resistivas</b>. Elas apontam contra o movimento, então seu trabalho é sempre negativo. A energia mecânica que retiram se transforma em energia térmica.</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>O bloco de ${f(M.SLIDE.m, 1)} kg desliza para um piso áspero a ${f(M.SLIDE.v0, 1)} m/s. Com μ<sub>c</sub> = ${f(M.SLIDE.mu)}, o atrito é <i>f</i> = μ<sub>c</sub><i>mg</i> = ${f(M.SLIDE.f)} N. Ele para depois de ${f(M.SLIDE.d)} m: |<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J, toda a sua <i>K</i>. A <i>E</i><sub>mec</sub> cai a zero; o total, incluindo o calor, nunca muda.</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "distância deslizada (m)", ylabel: "energia (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "Energia cinética e térmica em função da distância",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">Clique no bloco. Setas: ${SC.slide.F * 100} cm/N. Barras: ${SC.slide.E * 100} cm/J.</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "A energia cinética vira calor",
  },
  {
    kicker: '4.11', title: "Potência", sub: "a rapidez com que o trabalho é realizado",
    body: `
      <p class="lede">A <b>potência</b> é a taxa de realização de trabalho, ou de transformação de energia de uma forma em outra. Ela é medida em watts: 1 W = 1 J/s, e 1 cavalo-vapor = ${M.HP} W.</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>Os dois caixotes de ${M.LIFT.m} kg sobem ${f(M.LIFT.h, 1)} m com velocidade constante, então cada corda puxa com <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N e realiza ${f(M.LIFT.work, 0)} J. O mais rápido leva ${f(M.LIFT.tFast, 1)} s: ${f(M.LIFT.Pfast, 0)} W. O mais lento leva ${f(M.LIFT.tSlow, 1)} s: ${f(M.LIFT.Pslow, 0)} W. Mesmo trabalho, o dobro da potência. Quando se conhecem velocidades e tempos, ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} costuma ser o caminho mais rápido.</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "tempo (s)", ylabel: "trabalho realizado (J)", cursors: [['liftF'], ['liftS']], label: "Trabalho em função do tempo, rápido e lento",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "rápido: inclinação 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "lento: 49 W"] }] })}</div>
      <p class="hintline">Início e parada breves desprezados. Setas: ${SC.lift.F * 100} cm por newton.</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "Mesmo trabalho, metade do tempo",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `A força se decompõe em duas partes (cinza). <i>F</i> cos θ está ao longo do deslocamento e realiza todo o trabalho. <i>F</i> sen θ aponta para cima, a 90° do movimento, e não realiza trabalho: apenas faz o piso empurrar menos para cima. O trabalho da corda é igual à energia cinética da caixa, porque nada mais realiza trabalho.`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ (ao longo de Δx)", `${f(M.PULL.Fx)} N`], ["F sen θ (transversal)", `${f(M.PULL.Fy)} N, sem trabalho`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `Observe o ângulo entre o peso e a velocidade. Na subida, eles são opostos (180°): o trabalho da gravidade é negativo e a barra de K diminui. Na descida, eles têm o mesmo sentido (0°): o trabalho é positivo e K volta a crescer. A cada instante, K = K<sub>0</sub> + W<sub>g</sub>.`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["W da gravidade até agora", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `Momentos anteriores, separados por um quarto de volta: em cada um deles, a tração (em direção ao pino) e a velocidade (ao longo da circunferência) formam 90°. Em qualquer pequeno intervalo, o deslocamento é ao longo de <b>v</b>, então T·Δx·cos 90° = 0. O peso e a força de apoio da mesa são verticais e também não realizam trabalho.`,
    facts: () => [["tração T", `${f(M.WHIRL.T)} N`], ["ângulo entre T e v", '90°'], ["trabalho de T", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s, constante`], ['K', `${f(M.WHIRL.K)} J, constante`]] },
  car: { text: `O peso e a força normal são verticais, a 90° do movimento, então não realizam trabalho e são deixados de lado. A única força ao longo de Δx é a força da estrada, que também é a força resultante (vermelha). Seu trabalho, F·Δx, é toda a variação da energia cinética.`,
    facts: s => { const r = M.car(s.car.t); return [["F (estrada, para a frente)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_res = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `Suba o zero para ${f(M.DROP.ref2, 1)} m e todos os valores de U<sub>g</sub> diminuem em mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J. Abaixo do novo zero, U<sub>g</sub> é negativa. Mas a <i>variação</i> de U<sub>g</sub> durante a queda é a mesma, então a velocidade prevista é a mesma. Escolha o zero que deixar a conta mais simples.`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g, zero no solo", `${f(r.U)} J`], [`U_g, zero em ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["ΔU_g desde a soltura", `${f(r.U - M.DROP.E)} J nos dois casos`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `A seta cinza é a compressão Δx, medida a partir do comprimento natural da mola. A força elástica F<sub>s</sub> = −kΔx aponta no sentido contrário. Conforme o bloco desacelera, a barra de K se esvazia na barra de U<sub>s</sub>; na compressão máxima, tudo é U<sub>s</sub>. O total nunca muda.`,
    facts: s => { const r = M.spring(s.spring.t); return [["compressão Δx", `${f(r.x, 3)} m`], ["F_el = −kΔx", `${f(r.F)} N`], ["U_el = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_el", `${f(r.K + r.U)} J`]]; } },
  push: { text: `A área sob F(x) se divide em ${6} faixas. Cada uma é F(x<sub>i</sub>)·Δx, o trabalho em um passo curto em que a força quase não muda. A soma delas, ${f(M.pushStrips(6))} J, já está próxima da integral, ${f(M.PUSH.W)} J; faixas mais finas fecham a diferença. O piso é plano e liso, então o peso e a normal não realizam trabalho e toda a área é energia cinética.`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["W = ∫F dx até agora", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["soma de 6 faixas, empurrão todo", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `A linha tracejada é a tangente ao fio. A gravidade se divide em uma parte ao longo do fio, mg sen θ, e uma parte perpendicular a ele, compensada pela força do fio. Como U = mgh e dh/dx = sen θ ao longo do fio, a parte ao longo dele é exatamente −dU/dx. No fundo do vale e no topo da elevação a tangente é horizontal: não há força, há equilíbrio.`,
    facts: s => { const r = M.bead(s.bead.t); return [["x ao longo do fio", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx (inclinação)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `A ligação segue o modelo de Lennard-Jones, U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶], r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm; o átomo pesado quase não se move. Os fantasmas marcam os pontos de retorno, onde U = E e o átomo para. A parábola azul tracejada é ½k(r − r<sub>0</sub>)² com k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m: ela se ajusta ao fundo do poço, e por isso pequenas vibrações são harmônicas simples com ω² = U″/m. Mais acima, o poço real é assimétrico, íngreme por dentro e suave por fora, então essa oscilação é mais lenta e passa mais tempo com a ligação esticada.`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T pequena / esta oscilação", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `O peso se divide em mg sen θ, ao longo da trajetória, e mg cos θ, ao longo do fio. Só mg sen θ realiza trabalho: ele desacelera o pêndulo na subida e o acelera na descida. A tração e mg cos θ são perpendiculares ao movimento e não realizam trabalho, e por isso K + U<sub>g</sub> permanece constante.`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["ângulo θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sen θ (ao longo da trajetória)", `${f(r.Ftan)} N`], ["tração T", `${f(r.T)} N, sem trabalho`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `O peso e a normal não realizam trabalho e são deixados de lado. O atrito é a única força ao longo do movimento e aponta para trás: θ = 180°, então seu trabalho é −f·Δx. Esse trabalho negativo é exatamente a energia cinética perdida, que reaparece como calor no bloco e no piso.`,
    facts: s => { const r = M.slide(s.slide.t); return [["atrito f = μc mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_at = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["energia térmica", `${f(r.Eth)} J`], ["K + térmica", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `As setas cinzas são a elevação Δy de cada caixote. Em velocidade constante, a tração da corda é igual ao peso, então cada corda realiza W = mgΔy. Alturas iguais significam trabalhos iguais; o caixote mais rápido chega na metade do tempo, então sua corda fornece o dobro da potência.`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["rápido: trabalho até agora", `${f(a.W, 0)} J, P ${f(a.P, 0)} W`], ["lento: trabalho até agora", `${f(b.W, 0)} J, P ${f(b.P, 0)} W`], ["P = Fv (rápido)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
