// Chapter 7, page by page (after the AP Physics 1 organizer, Unit 8, with the AP Physics C additions). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, V_SCALE, A_SCALE, F_LIGHT, F_HEAVY, F_SHAPES, RACE_V, F_PAX, F_WRENCH, F_SLIP, P_SCALE, LP_SCALE } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const dg = r => (r * 180 / Math.PI).toFixed(1);
const cm = s => `${(s * 100).toFixed(s * 100 < 1 ? 1 : 0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
const sx = (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false }) {
  const X = x => sx(x, x0, x1), Y = y => sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${X(s.tag[0]) + 4}" y="${Y(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text class="ax" x="${X(x) + dx}" y="${Y(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${Y(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${Y(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const CH = { sx, sy };
const curvePts = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// race: where the energy goes, a stacked bar per racer
function energyBars() {
  const bw = W - 150 - P.r, rowH = 30, top = 22, mgh = M.RACE.m * M.G * M.RACE.h;
  const rows = M.RACE.list.map((o, i) => {
    const kt = 1 / (1 + o.f), y = top + i * rowH;
    return `<text class="ax" x="${140}" y="${y + 14}" text-anchor="end">${o.name}</text>
      <rect class="bar" x="150" y="${y}" width="${(bw * kt).toFixed(1)}" height="18"/>
      <rect x="${(150 + bw * kt).toFixed(1)}" y="${y}" width="${(bw * (1 - kt)).toFixed(1)}" height="18" fill="${COLOR.mid}"/>
      <text class="ax" x="${155}" y="${y + 13}">${Math.round(kt * 100)}%</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="Parcela da energia cinética que é de translação e de rotação para cada corredor">
    <text class="lab" x="150" y="14">mgh = ${f(mgh)} J na base →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv² (movendo-se)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω² (girando)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Rotação", sub: "girar, na linguagem do movimento",
    body: `
      <p class="lede">Todos os pontos de uma roda que gira percorrem o mesmo <b>ângulo</b> θ (em radianos) no mesmo intervalo de tempo. Por isso descrevemos a roda inteira com ângulos: ${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)} em rad/s, ${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)} em rad/s².</p>
      <p>O sentido anti-horário é positivo. Esta roda acelera a ${f(M.WHEEL.alpha, 1)} rad/s² e depois freia com o mesmo módulo. Ao acelerar, ω e α têm o <b>mesmo sinal</b>; ao desacelerar, sinais <b>opostos</b>. As equações da cinemática continuam valendo com x → θ, v → ω, a → α:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>sem Δθ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>sem ω</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>sem t</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "tempo (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "Velocidade angular em função do tempo: sobe, depois desce",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">Clique na roda para ver o ângulo que ela percorreu.</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "Uma roda acelerando e depois freando",
  },
  {
    kicker: '7.1', title: "Dois passageiros", sub: "v = rω",
    body: `
      <p class="lede">Em um carrossel, as duas crianças têm o mesmo ω. A que está na borda percorre uma circunferência maior no mesmo tempo, então move-se mais rápido: o dobro do raio, o dobro da velocidade.</p>
      <table class="data">
        <tr><th></th><th>linear</th><th>angular</th><th>relação</th></tr>
        <tr><td>deslocamento</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>velocidade</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>aceleração</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>Cada criança também tem uma aceleração centrípeta a<sub>c</sub> = rω² em direção ao centro, devida à mudança de direção.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "tempo (s)", ylabel: "velocidade v (m/s)", cursors: ['disc1', 'disc2'], label: "Velocidade dos dois passageiros em função do tempo",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">Clique para separar a aceleração de cada criança. v: ${cm(V_SCALE)} por m/s; a: ${cm(A_SCALE)} por m/s².</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "Dois passageiros, um só ω",
  },
  {
    kicker: '7.2', title: "Torque", sub: "o que faz as coisas girarem",
    body: `
      <p class="lede">Um empurrão só faz a porta girar se atuar longe da dobradiça e não diretamente sobre ela. Seu efeito de giro é o <b>torque</b>, em N·m:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r vai da dobradiça ao ponto do empurrão, e φ é o ângulo entre r e F. Só F sen φ, a parte perpendicular à porta, a faz girar.</p>
      <table class="data">
        <tr><th>o mesmo empurrão de ${f(M.DOOR.F, 0)} N</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "ângulo φ entre r e F (°)", ylabel: "τ (N·m)", label: "Torque em função do ângulo do empurrão para duas distâncias",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">Clique nas portas para desenhar cada braço de alavanca. Setas ${cm(F_LIGHT)} por newton.</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "Mesmo empurrão, três torques",
  },
  {
    kicker: '7.3', title: "Equilíbrio", sub: "sem empurrão, sem giro",
    body: `
      <p class="lede">Uma ponte de prancha e uma caixa de ${M.PLANK.m} kg deslizada devagar sobre ela. Para ficar em equilíbrio, Σ<i>F</i> = 0 <i>e</i> Στ = 0.</p>
      <p>Calcule os torques em relação ao ponto com mais incógnitas: o apoio A, onde <i>F</i><sub>A</sub> não tem braço de alavanca. Anti-horário +, horário −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>Então Σ<i>F</i> = 0 dá <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>. Quanto mais perto a caixa está de um apoio, mais esse apoio sustenta.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "posição x do caixote a partir de A (m)", ylabel: "força de apoio (N)", cursors: ['plankA', 'plankB'], label: "Forças de apoio em função da posição do caixote",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">Clique na prancha para ver os torques em relação a A. Setas ${cm(F_HEAVY)} por newton.</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `Uma prancha de ${M.PLANK.M} kg, uma caixa de ${M.PLANK.m} kg`,
  },
  {
    kicker: '7.4', title: "A escada", sub: "qual a menor inclinação possível?",
    body: `
      <p class="lede">Uma escada de ${M.LADDER.m} kg em um piso áspero, apoiada em uma parede lisa, que só pode empurrar na horizontal.</p>
      <p>Forças: <i>F</i><sub>N</sub> = mg e <i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>. Torques em relação ao pé O, onde duas forças se anulam:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>Quanto mais baixa a escada, mais atrito o pé precisa. O atrito dá no máximo μ<sub>s</sub>mg, então ela escorrega abaixo de ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)}: ${dg(M.LADDER.thMin)}° para μ<sub>s</sub> = ${f(M.LADDER.muS)}, qualquer que seja a massa ou o comprimento.</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "ângulo da escada θ (°)", ylabel: "atrito necessário (N)", cursors: ['ladder'], label: "Atrito necessário em função do ângulo da escada",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "máximo atrito disponível"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">mín</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">Clique na escada para ver os braços de alavanca em relação a O. Setas ${cm(F_HEAVY)} por newton.</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "Uma escada em piso áspero",
  },
  {
    kicker: '7.5', title: "Momento de inércia", sub: "Στ = Iα",
    body: `
      <p class="lede">A segunda lei de Newton para a rotação é Στ = Iα. O <b>momento de inércia</b> ${tex.inline(String.raw`I = \sum mr^2`)} faz o papel da massa, e a massa longe do eixo é a que mais conta.</p>
      <p>Cada forma tem ${f(M.SHAPES.M, 1)} kg, raio ${f(M.SHAPES.R, 1)} m e a mesma força de ${f(M.SHAPES.F, 1)} N em um fio na borda: τ = ${f(M.SHAPES.tau)} N·m.</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "tempo (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "Velocidade angular do anel, do disco e da esfera",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">Clique nas formas para cortar o disco em anéis. Setas ${cm(F_SHAPES)} por newton.</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "Mesmo torque, três formas",
  },
  {
    kicker: "7.6 · AP Physics C", title: "Somando I", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">Corte um corpo em pedaços pequenos dm e some r² dm de todos: ${tex.inline(String.raw`I = \int r^2\,dm`)}. O resultado depende de onde está o eixo.</p>
      <p>Uma haste uniforme (${f(R0.M, 1)} kg, ${f(R0.L, 1)} m) tem ${tex.inline(String.raw`\lambda = \frac{M}{L}`)}, então uma fatia dx tem dm = λ dx. Um disco é feito de anéis finos, cada um com dm = σ·2πr dr (${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>haste, eixo no centro</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>haste, eixo na extremidade</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>disco, eixo no centro</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "distância r ao eixo (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "Contribuição para I por metro de haste em função da distância ao eixo",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `extremidade: área 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `centro: 2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">Clique para separar as fatias e os anéis e comparar a soma com a integral.</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "Fatias e anéis",
  },
  {
    kicker: "7.7 · AP Physics C", title: "Eixos paralelos", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">Desloque o eixo a uma distância d do centro de massa e I aumenta de Md²:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>Presa pela extremidade, ${tex.inline(String.raw`d = \frac{L}{2}`)}: ${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)} (uma porta nas dobradiças: ⅓MW²). Assim, o mesmo τ = ${f(M.PAX.tau)} N·m a faz acelerar quatro vezes mais devagar.</p>
      <table class="data">
        <tr><th>presa em</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "tempo (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "Velocidade angular das duas hastes em função do tempo",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "preso na extremidade"] : [0.75, 2.2, "no centro"] })) })}</div>
      <p class="hintline">Clique nas hastes para ver a distância d. Setas ${cm(F_PAX)} por newton.</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "Mesmo empurrão, dois eixos",
  },
  {
    kicker: '7.8', title: "Trabalho e potência", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">Um empurrão de ${f(WR.F, 0)} N em uma chave de ${f(WR.r, 2)} m de comprimento gira uma porca. A mão se move ao longo de um arco s = rΔθ, então o trabalho que ela realiza é</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>o equivalente rotacional de W = Fd. A taxa de realização de trabalho é a potência, equivalente de P = Fv:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>Aqui τ = ${f(WR.tau, 0)} N·m a uma velocidade constante de ${f(WR.w, 1)} rad/s: P = ${f(WR.P, 0)} W, e um movimento de 120° custa ${f(M.wrench(9).W, 1)} J. O atrito da rosca mantém ω constante, então esse trabalho vira calor, não rotação. Sem atrito, iria para ½Iω².</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "ângulo girado Δθ (rad)", ylabel: "trabalho W (J)", cursors: ['wrench'], label: "Trabalho em função do ângulo girado: uma reta com inclinação τ",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `inclinação = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">Clique na chave para ver o raio e o arco. Seta: ${cm(F_WRENCH)} por newton.</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "Uma chave em uma porca",
  },
  {
    kicker: '7.9', title: "Rolamento", sub: "a corrida rampa abaixo",
    body: `
      <p class="lede">Uma esfera, um disco e um anel rolam a partir do repouso por uma rampa de ${dg(M.RACE.theta)}°, ao lado de uma caixa que desliza no gelo. Os corpos que rolam precisam gastar parte da energia na rotação:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>Com I = fmR² e ${tex.inline(String.raw`\omega = \frac{v}{R}`)}, ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}. A massa e o raio se cancelam; quanto menor o fator de forma f, mais rápido. A caixa vence, depois a esfera, o disco e o anel. Rolando <i>subindo</i> uma ladeira, a energia de rotação rende altura extra.</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">Clique nos corredores para ver como um disco rola. Setas: ${cm(RACE_V)} por m/s.</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "Caixa, esfera, disco, anel",
  },
  {
    kicker: "7.10 · AP Physics C", title: "Deslizando e depois rolando", sub: "uma bola de boliche",
    body: `
      <p class="lede">Uma bola de boliche sai da mão a ${f(B.v0, 1)} m/s sem girar. Sua parte de baixo derrapa, então o atrito cinético μ<sub>k</sub>mg atua para trás: ele freia a bola e, atuando em R, a faz girar.</p>
      <table class="data cols">
        <tr><th>movendo-se: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>girando: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>Ela passa a rolar quando v = Rω:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>Com μ<sub>k</sub> = ${f(B.muK, 1)}: t* = ${f(B.tStar)} s e ${f(B.xStar)} m, depois rola a ${f(B.vf)} m/s. ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J viraram calor.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "tempo (s)", ylabel: "velocidade (m/s)", cursors: ['slipV', 'slipW'], label: "Velocidade v da bola e velocidade Rω da borda em função do tempo, se encontrando em t*",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">Clique na bola para ver a rapidez com que sua parte de baixo desliza. v: ${cm(RACE_V)} por m/s; f: ${cm(F_SLIP)} por newton.</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "Lançada deslizando",
  },
  {
    kicker: '7.11', title: "O poço", sub: "força e torque juntos",
    body: `
      <p class="lede">Um balde de ${f(M.WELL.m, 1)} kg preso a uma corda enrolada em um tambor de ${f(M.WELL.M, 1)} kg, um cilindro maciço. Solte: o balde cai e o tambor começa a girar.</p>
      <table class="data cols">
        <tr><th>balde: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>tambor: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}, então ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N, menor que o peso. Um tambor mais pesado significa uma queda mais lenta.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "tempo (s)", ylabel: "velocidade do balde (m/s)", cursors: ['well'], label: "Velocidade do balde em função do tempo, comparada com a queda livre",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "no tambor"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "queda livre"] }] })}</div>
      <p class="hintline">Clique no poço para comparar com a queda livre. Setas: ${cm(F_LIGHT)} por newton.</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "Um balde e um tambor enrolador",
  },
  {
    kicker: '7.12', title: "Impulso angular", sub: "τΔt = ΔL",
    body: `
      <p class="lede">Um corpo que gira tem <b>momento angular</b> L = Iω. Um torque o altera, assim como uma força altera p:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt é o <b>impulso angular</b>, a área sob o gráfico τ–t. Dois carrosséis iguais (I = ½MR² = ${f(M.IMP.I, 0)} kg·m²) recebem dois empurrões na borda: A forte e curto, B suave e longo. As áreas são iguais, então terminam com o mesmo L e o mesmo ω = ${f(IM[0].wf)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "tempo (s)", ylabel: "torque τ (N·m)", cursors: ['impT0', 'impT1'], label: "Torque em função do tempo para os dois empurrões: áreas iguais",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B: ${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A: ${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">Clique em um carrossel para ver seu braço de alavanca. Setas: ${cm(F_HEAVY)} por newton.</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "Forte e curto, suave e longo",
  },
  {
    kicker: '7.13', title: "O giro", sub: "momento angular, L = Iω",
    body: `
      <p class="lede">Sem torque externo, o <b>momento angular</b> L = Iω não pode mudar: I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>.</p>
      <p>Uma patinadora gira segurando pesos de ${f(M.SKATE.m, 1)} kg com os braços abertos e depois os ergue acima da cabeça. O gelo quase não exerce torque. Puxar a massa para perto reduz I, então ω aumenta. L se conserva, mas K<sub>r</sub> aumenta: os braços realizam trabalho.</p>
      <table class="data">
        <tr><th></th><th>braços abertos</th><th>braços para cima</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "tempo (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "Velocidade angular da patinadora em função do tempo",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">Clique na patinadora para ver onde os pesos estavam no início.</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "Braços para dentro, giro mais rápido",
  },
  {
    kicker: "7.14 · AP Physics C", title: "L de uma partícula", sub: "L = r × p",
    body: `
      <p class="lede">Uma bola que desliza em linha reta tem momento angular em relação a um ponto O:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d é a distância de O à linha de movimento. Enquanto a bola desliza, r e φ mudam, mas r sen φ continua igual a d: <b>L é constante</b> ao longo de uma reta. Então ela atinge uma haste de ${f(HT.M, 1)} kg presa em O. O pino não exerce torque em relação a O, então L em relação a O se conserva:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>Elástico: a bola de ${f(HT.m, 1)} kg volta a ${f(-HT.v1)} m/s; a haste gira a ${f(HT.w)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "tempo (s)", ylabel: "L em relação a O (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "Momento angular da bola, da haste e total em função do tempo",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">Clique para desenhar L como vetores. p: ${cm(P_SCALE)} por kg·m/s.</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "Uma bola, um pino e uma barra",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `A linha tracejada é onde o raio marcado começou; o arco cinza é o ângulo que ele percorreu desde então, θ, medido em radianos. A válvula percorreu um arco s = rθ ao longo do aro. Todos os pontos da roda giram o mesmo θ, mas os pontos mais afastados percorrem mais. Uma volta completa é 2π rad de deslocamento angular, mesmo que a válvula volte ao ponto de partida (deslocamento linear zero).`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} voltas`], ["comprimento de arco s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["velocidade da borda v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `A aceleração de cada pessoa se divide em duas. a<sub>t</sub> (ao longo da trajetória) muda sua rapidez; aponta para a frente enquanto o brinquedo acelera e para trás quando ele desacelera. a<sub>c</sub> (para o centro) a faz girar em torno do círculo e cresce com ω². A seta vermelha é a soma delas, ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}. Ambas dobram com o dobro do raio.`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α (iguais)", `${f(q.w)} rad/s, ${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `Prolongue cada força ao longo de sua <b>linha de ação</b> (tracejada). O <b>braço de alavanca</b> r<sub>⊥</sub> é a menor distância da dobradiça a essa linha, perpendicular a ela. τ = F·r<sub>⊥</sub>. Na porta da direita, o empurrão se divide em F<sub>⊥</sub>, que gira a porta, e F<sub>∥</sub>, que empurra ao longo dela, contra a dobradiça, e não ajuda a girar. Reduza r pela metade, ou incline o empurrão para 30° (sen 30° = ½), e o torque cai pela metade.`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `Torques em relação a A. Cada força gira a prancha por (sua distância a A) × (força). O peso da prancha atua em seu meio, L/2; o da caixa, em x; F<sub>B</sub>, em L. F<sub>A</sub> atua no pivô, então não tem torque. Os pesos giram a prancha no sentido horário (−), F<sub>B</sub> no anti-horário (+), e eles se cancelam.`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["τ de F<sub>B</sub> (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["τ da tábua Mg (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["τ da caixa mg (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["Στ em relação a A", "0 N·m"], ["F<sub>A</sub>, F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `Em relação ao pé O, só duas forças têm torque. A força da parede é horizontal, então prolongue-a para o lado: seu braço de alavanca é a altura do topo, L sen θ. O peso é vertical, então prolongue-o para baixo: seu braço de alavanca é a distância horizontal até o meio, ½L cos θ. F<sub>N</sub> e f<sub>s</sub> atuam no próprio O e não entram.`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sen θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["atrito necessário", `${f(q.f, 1)} N`], ["máximo disponível μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `O disco se separa em quatro anéis finos de mesma largura. Cada anel tem toda a massa a cerca de um raio, então seu I é cerca de mr². Os anéis externos têm mais massa <i>e</i> ficam mais longe, por isso dominam. Somando todos, obtém-se ½MR², metade de um anel com toda a massa na borda. Uma esfera maciça tem ainda mais massa perto do eixo: ⅖MR².`,
    facts: () => M.discAsRings(4).map((r, k) => [`anel ${k + 1}: ${f(r.r0, 1)}–${f(r.r1, 1)} m, ${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `Rolando sem deslizar, o ponto que toca a rampa está momentaneamente em repouso. O centro se move a v e o topo a 2v: o disco todo gira em torno do ponto de contato. É por isso que ${tex.inline(String.raw`\omega = \frac{v}{R}`)}. A caixa, deslizando no gelo, não tem rotação a "pagar" e chega primeiro. A divisão de energia é a mesma para qualquer massa ou tamanho: a esfera fica com ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% como ½mv².`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `O fantasma é um balde em queda livre: sem nada para girar, ele cairia com g. A corda puxa a borda do tambor, a uma distância r do eixo e perpendicular a ele, então seu torque é rT. Esse torque precisa fazer o tambor girar, então T fica abaixo de mg e o balde cai com apenas ${f(M.WELL.a)} m/s². Duas massas sobre uma polia pesada (máquina de Atwood) funcionam do mesmo modo: ${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}.`,
    facts: s => { const q = M.well(s.well.t); return [["o balde cai", `${f(q.y)} m a ${f(q.v)} m/s`], ["em queda livre seria", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["torque rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["ω do tambor", `${f(q.w)} rad/s`]]; } },
  skater: { text: `As esferas fantasmas marcam onde estavam os pesos com os braços abertos. Movê-los a partir de r = ${f(M.SKATE.rOut)} m reduz 2mr² de ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} para ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m². L = Iω não muda, então ω aumenta pelo mesmo fator em que I diminui.`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `As fatias se separam e os anéis se soltam. Cada fatia tem a mesma massa dm = λΔx, mas sua parte de I é r²dm, então as fatias distantes contam mais: na haste presa na ponta, a última fatia está 19 vezes mais longe que a primeira, então conta 19² = 361 vezes mais. Somando as fatias, ${tex.inline(String.raw`\sum r^2\Delta m`)}, a soma se aproxima da integral à medida que as fatias ficam mais finas. Os anéis funcionam do mesmo modo, mas a massa de cada anel também cresce com r (dm = σ2πr dr), então ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}.`,
    facts: () => [[`${R0.N} fatias, eixo no centro`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["integral ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} fatias, eixo na ponta`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["integral ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 fatias, centro", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `A linha tracejada é um segundo eixo que passa pelo centro de massa da haste presa pela extremidade, paralelo ao pino. Em torno desse eixo, a haste tem ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)}, o mesmo valor da outra haste. Medida a partir do pino, cada pedaço fica na sua posição em relação ao centro de massa mais ${tex.inline(String.raw`d = \frac{L}{2}`)}. Elevando ao quadrado e somando, os termos cruzados se cancelam (em torno do centro de massa, os pedaços se equilibram), e sobra I<sub>cm</sub> + Md². O teorema só vale a partir do eixo que passa pelo centro de massa: é aí que I é mínimo.`,
    facts: s => PX.map(p => [`preso em ${p.key}: I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}: ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `O contorno cinza mostra onde o movimento começou. A trajetória da mão é o arco cinza, s = rΔθ, e a força é sempre ao longo dele, perpendicular ao cabo. Então W = Fs = F·rΔθ = τΔθ: o trabalho é o torque vezes o ângulo (em radianos). Uma chave com o dobro do comprimento precisa da metade da força para o mesmo τ, mas a mão percorre o dobro da distância: o mesmo trabalho.`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["arco s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `A parte de baixo da bola se move com v − Rω (cinza, no chão). Enquanto isso não é zero, a bola derrapa e o atrito cinético aponta contra esse movimento. v diminui e Rω aumenta (a seta cinza de cima) até se igualarem; então a parte de baixo fica em repouso, o atrito cessa e a bola rola. Em torno da linha de contato o atrito não faz torque, então mvR + Iω permanece o mesmo: ${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} dá ${tex.inline(String.raw`v = \frac{5v_0}{7}`)} de novo.`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["a parte de baixo desliza a v − Rω", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N para trás` : "nenhum: rolamento"], ['K', `${f(q.K, 1)} J de ${f(0.5 * B.m * B.v0 ** 2, 1)} J`]]; } },
  impulse: { text: `Cada empurrão age na borda, perpendicular ao raio, então o braço de alavanca é o raio inteiro R = ${f(M.IMP.R, 1)} m e τ = FR. O empurrão forte dá um τ grande por pouco tempo; o suave, um τ pequeno por mais tempo. O que conta para a rotação final é τΔt, a área. Depois do empurrão não há torque (o mancal é liso), então L se mantém.`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}: τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → L agora ${f(q.L, 0)}, ω ${f(q.w)} rad/s`]; }) },
  particle: { text: `L em relação a O desenhado como vetores, para cima quando é anti-horário visto de cima (regra da mão direita). Antes do choque, só a bola tem L, mv<sub>0</sub>d. Depois, o L da bola aponta para baixo (ela se move no sentido oposto) e o da haste aponta para cima. O total, em azul, não muda: o pino empurra a haste no próprio O, então não faz torque em relação a O. A quantidade de movimento linear <i>não</i> se conserva aqui: o pino empurra.`,
    facts: s => { const q = M.hit(s.particle.t); return [["r (de O até a bola)", `${f(q.r)} m`], ["r sen φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["L da bola = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["L da barra = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};
