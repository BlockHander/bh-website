// Chapter 5, page by page (after the AP Physics 1 organizer, Unit 6). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, F_WALL, F_EGG, EGG_ZOOM, CRASH_SCALE, W_SCALE, W_PLATE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const k = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const cm = s => `${(s * 100).toFixed(0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 140, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const d = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  const paths = series.map(s => (s.fill ? `<path class="area" d="${d(s.pts)}L${sx(s.pts.at(-1)[0]).toFixed(1)},${sy(0).toFixed(1)}L${sx(s.pts[0][0]).toFixed(1)},${sy(0).toFixed(1)}Z"/>` : '') +
    `<path class="${s.cls || 'curve'}" d="${d(s.pts)}"/>` + (s.tag ? `<text class="lab${s.cls === 'total' ? ' blue' : ''}" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.tag[3] ? ' text-anchor="end"' : ''}>${s.tag[2]}</text>` : '')).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const samples = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// collision pages: momentum of each cart and the total, against time
export const COLL_T = { y0: -3, y1: 7 };
const momChart = (c, key, tags) => chart({
  x0: 0, x1: c.run, ...COLL_T, xlabel: "tempo (s)", ylabel: "quantidade de movimento (kg·m/s)", cursors: [key], label: "Quantidade de movimento de cada carrinho e o total em função do tempo",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, total", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th><i>P</i> total</th><th><i>EC</i></th></tr>
    <tr><td>antes</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>depois</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vetores de quantidade de movimento somados ponta a cauda">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_carro ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_caminhão ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · leste → norte ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "altura (m)", cursors: ['shell'], label: "Trajetórias da casca, de suas duas metades e do centro de massa",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "centro de massa"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "metade de trás", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "metade da frente"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "x ao longo da haste (m)", ylabel: "λ (kg/m) e x·λ (kg)", cursors: ['rodL', 'rodM'], label: "Densidade linear e seu momento ao longo da barra; o ponto de equilíbrio está marcado",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: área = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: área = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "número de faixas n", ylabel: "soma das faixas ÷ valor exato", label: "Estimativas do centro de massa por soma de faixas se aproximando da integral à medida que n cresce",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "superior: triângulo", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "inferior: semicírculo", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "a integral", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Quantidade de movimento", sub: "quão difícil é pará-lo",
    body: `
      <p class="lede">A <b>quantidade de movimento</b> mede o quanto é difícil parar um objeto em movimento: massa vezes velocidade, um vetor em kg·m/s.</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>Uma bola leve e rápida e um carrinho pesado e lento podem ter a mesma quantidade de movimento:</p>
      <table class="data">
        <tr><th></th><th>massa</th><th>velocidade</th><th>quantidade de movimento</th><th>EC</th></tr>
        <tr><td>bola</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>carrinho</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>Mas a energia cinética não é a mesma: ${tex.inline(String.raw`K = \frac{p^2}{2m}`)}, então o mais leve tem mais. Uma variação da quantidade de movimento é Δ<i>p</i> = <i>m</i>Δ<i>v</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "velocidade (m/s)", ylabel: "quantidade de movimento (kg·m/s)", label: "Quantidade de movimento em função da velocidade para 0.5 kg e 2 kg",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">Setas de quantidade de movimento: ${cm(P_SCALE)} por kg·m/s. Clique para somar velocidades.</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "Mesmo p, m e v diferentes",
  },
  {
    kicker: '5.1', title: "Impulso", sub: "uma força ao longo de um tempo",
    body: `
      <p class="lede">Empurre um objeto por um tempo e sua quantidade de movimento muda. A força vezes o tempo é o <b>impulso</b>.</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>A bola de ${f(Wl.m, 1)} kg chega a +${f(Wl.v, 1)} m/s e sai a −${f(Wl.v, 1)} m/s: Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s, o dobro da sua quantidade de movimento, pois ela precisa parar <i>e</i> voltar.</p>
      <p>A força da parede sobe e desce ao longo de ${f(Wl.tau, 2)} s, com pico de ${f(Wl.Fpk, 0)} N. A <b>área sob o gráfico força–tempo</b> é o impulso, ${f(Wl.J, 1)} N·s: o mesmo que uma força constante de ${f(Wl.Favg, 0)} N por ${f(Wl.tau, 2)} s. Ele aponta no sentido da força, para longe da parede.</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "tempo (s)", ylabel: "força da parede (N)", cursors: ['wall'], label: "Força na bola em função do tempo; a área sombreada é o impulso",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `área = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C: para uma força variável, o impulso é a integral ${tex.inline(String.raw`J = \int F\,dt`)}. Para este pulso:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">Velocidade ${M.SLOW_HIT}×. Força ${cm(F_WALL)} por newton. Clique para ver Δp.</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "A força da parede inverte o movimento da bola",
  },
  {
    kicker: '5.2', title: "Menos força", sub: "o mesmo Δp, em mais tempo",
    body: `
      <p class="lede">Dois ovos caem ${f(Eg.h * 100, 0)} cm e chegam a ${f(Eg.v0, 1)} m/s. Cada um precisa perder ${f(Eg.J, 2)} kg·m/s, então cada um precisa do mesmo impulso.</p>
      <p>O travesseiro cede e leva ${f(Eg.tauSoft, 2)} s; o chão leva ${f(Eg.tauHard, 2)} s. <i>F</i>Δ<i>t</i> é fixo, então um tempo seis vezes menor significa uma força seis vezes maior:</p>
      <table class="data">
        <tr><th></th><th>tempo de parada</th><th>força resultante média</th><th>pico</th></tr>
        <tr><td>travesseiro</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>chão</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "tempo após o pouso (s)", ylabel: "força resultante (N)", cursors: ['eggS', 'eggH'], label: "Dois pulsos de força com a mesma área",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "chão: mesma área"] }] })}</div>
      <p>Airbags, zonas de deformação e joelhos dobrados não mudam Δ<i>p</i>; eles aumentam Δ<i>t</i>.</p>
      <p class="hintline">Desenhado ${EGG_ZOOM}× o tamanho real a ${M.SLOW_HIT}× a velocidade. Vermelho: força resultante, ${cm(F_EGG * EGG_ZOOM)} por newton. Clique para comparar.</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "Mesmo Δp, distribuído no tempo",
  },
  {
    kicker: '5.3', title: "Conservação", sub: "carrinhos que se grudam",
    body: `
      <p class="lede">Trate os dois carrinhos como um só <b>sistema fechado</b>, sem força externa resultante. A quantidade de movimento total não pode mudar.</p>
      <p>Os carrinhos trocam impulsos iguais e opostos: o que um perde, o outro ganha.</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg a ${f(S.u1, 1)} m/s encontra ${f(S.m2, 1)} kg a ${f(S.u2, 1)} m/s. Eles ficam grudados a ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)}. <b>Perfeitamente inelástica</b>: a EC se perde em calor, som e amassados.</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">Azul: <i>P</i> total. Disco: centro de massa. Clique para comparar.</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔEC < 0",
  },
  {
    kicker: '5.4', title: "Colisões elásticas", sub: "carrinhos que quicam",
    body: `
      <p class="lede">Se os carrinhos se afastam quicando e nenhuma energia se perde, a colisão é <b>elástica</b>: a quantidade de movimento <i>e</i> a energia cinética se conservam.</p>
      <p>${f(B.m1, 1)} kg a ${f(B.u1, 1)} m/s atinge ${f(B.m2, 1)} kg em repouso. Duas incógnitas, duas equações:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>Então <i>v</i>₁′ = ${f(B.v1, 1)} m/s e <i>v</i>₂′ = ${f(B.v2, 1)} m/s. Impulsos iguais e opostos de ${f(B.m2 * B.v2, 1)} N·s: a menor massa sofre a maior Δ<i>v</i>.</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔKE = 0",
  },
  {
    kicker: '5.5', title: "Explosões", sub: "separados a partir do repouso",
    body: `      <p class="lede">Dois carrinhos estão juntos, em repouso; uma mola entre eles é liberada. A quantidade de movimento total era zero, então continua zero.</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p>Com <i>v</i> = 0, as duas quantidades de movimento são iguais e opostas, então o carrinho de ${f(X.m1, 1)} kg se move três vezes mais rápido que o de ${f(X.m2, 1)} kg. Os ${f(X.Q, 1)} J da mola se tornam energia cinética: a EC <i>aumenta</i>.</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>colisão</th><th>Δ<i>p</i></th><th>Δ<i>EC</i></th><th>pista</th></tr>
        <tr><td>inelástica</td><td>0</td><td>&lt; 0</td><td>EC perdida; mais ainda se ficam grudados</td></tr>
        <tr><td>elástica</td><td>0</td><td>0</td><td>quicam, nada se perde</td></tr>
        <tr><td>explosão</td><td>0</td><td>&gt; 0</td><td>começam juntos, se afastam</td></tr>
      </table>
      <p class="hintline">O centro de massa permanece parado. Clique para ver antes e depois.</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔKE > 0",
  },
  {
    kicker: '5.6', title: "Pêndulo balístico", sub: "quantidade de movimento, depois energia",
    body: `      <p class="lede">Um pedaço de argila de ${f(Pd.m, 1)} kg a ${f(Pd.u, 0)} m/s fica preso em um bloco de ${f(Pd.M, 1)} kg pendurado em um fio de ${f(Pd.L, 1)} m, e o bloco sobe oscilando. Dois passos, duas leis:</p>
      <table class="data">
        <tr><th>passo</th><th>lei</th><th>aqui</th></tr>
        <tr><td>o choque</td><td>${tex.inline(String.raw`\Delta p = 0`)}: ${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>a subida</td><td>${tex.inline(String.raw`\Delta E = 0`)}: ${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>A energia não se conserva no choque (${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J), e a quantidade de movimento não se conserva na subida (o fio e a gravidade são forças externas). Com Δ<i>y</i> = <i>L</i>(1 − cos θ), θ = ${deg(Pd.theta)}°:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "tempo após o impacto (s)", ylabel: "energia (J)", cursors: ['pendK', 'pendU'], label: "Energia cinética e potencial durante a subida",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">Clique para marcar Δy, L e θ, e outras formas de achar v′.</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "No impacto Δp = 0, na oscilação ΔE = 0",
  },
  {
    kicker: '5.7', title: "Duas dimensões", sub: "uma colisão em um cruzamento",
    body: `      <p class="lede">Um carro de ${k(C.m1)} kg indo para o leste a ${f(C.v1, 0)} m/s e um caminhão de ${k(C.m2)} kg indo para o norte a ${f(C.v2, 0)} m/s colidem e ficam presos um ao outro. A quantidade de movimento se conserva em cada direção separadamente.</p>
      <table class="data">
        <tr><th>leste (<i>x</i>)</th><th>norte (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>Some as quantidades de movimento ligando a ponta de uma à origem da outra: ${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s, então ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}, ${C.angle.toFixed(1)}° ao norte do leste. Nunca some as velocidades escalares.</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">Setas aqui: ${cm(CRASH_SCALE)} por 1000 kg·m/s. Clique para somá-las ponta a origem.</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_carro + p_caminhão = P",
  },
  {
    kicker: '5.8', title: "Centro de massa", sub: "segue em frente como se nada tivesse acontecido",
    body: `      <p class="lede">O <b>centro de massa</b> é a posição média de um sistema, ponderada pelas massas. Forças internas não alteram o modo como ele se move: nas páginas dos carrinhos, ele seguiu em linha reta através de todas as colisões.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>Um projétil de ${f(Sh.m, 1)} kg é lançado a ${f(Sh.v0, 0)} m/s, ${Sh.deg}° acima da horizontal, e explode em duas metades iguais no ponto mais alto. A metade de trás fica parada e cai em ${tex.inline(String.raw`\frac{R}{2}`)}. A metade da frente leva toda a quantidade de movimento, ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)}, e cai em ${tex.inline(String.raw`\frac{3R}{2}`)}. O centro de massa cai em <i>R</i> = ${f(Sh.R)} m, como se nunca tivesse explodido.</p>
      <div class="charts">${shellChart}</div>
      <p>Dica: os dois pedaços sempre recebem impulsos iguais e opostos, então o mais leve sofre a maior Δ<i>v</i>.</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "O centro de massa cai em R",
  },
  {
    kicker: "5.9 · AP Physics C", title: "Corpos sólidos", sub: "centro de massa por integração",
    body: `      <p class="lede">Divida uma haste maciça em pedaços ${tex.inline(String.raw`dm = \lambda\,dx`)} (λ: massa por metro), pondere cada um pela sua posição e integre.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>haste de ${f(Rd.L, 1)} m</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}, λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>Divida por ${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)}: ${tex.inline(String.raw`\frac{2L}{3}`)}, além do meio. Cada haste se equilibra sobre uma lâmina em seu <i>x</i><sub>cm</sub>, onde o torque resultante ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}.</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">Mais escuro = mais denso. Clique para dividir (${cm(W_SCALE)} por N).</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "Em equilíbrio em x_cm",
  },
  {
    kicker: "5.10 · AP Physics C", title: "Placas", sub: "faixa por faixa",
    body: `      <p class="lede">Corte uma placa (σ = ${f(M.SIGMA, 1)} kg/m²) em faixas paralelas a uma borda. Uma faixa a uma distância <i>u</i> da borda, com largura <i>w</i>(<i>u</i>), tem ${tex.inline(String.raw`dm = \sigma w\,du`)}.</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>placa</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>triângulo, <i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>semicírculo, <i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ área ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}. O triângulo é a haste da página anterior girada de lado: a partir do vértice, suas faixas se alargam como ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)}. As somas das faixas vão se aproximando:</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">Pinos nos centros de massa. Clique para separar as faixas (${cm(W_PLATE)} por N).</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "Partes e furos", sub: "some as peças, subtraia os vazios",
    body: `      <p class="lede">Para um corpo feito de peças simples, coloque a massa de cada peça no seu próprio centro de massa e some. Um buraco é uma peça de massa negativa.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L, a partir do canto interno</th><th>massa</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>braço A, ${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>braço B, ${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>o L</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>Esse ponto está no vão, não no L. Como um anel ou um bumerangue, ele não se equilibra sobre um pino, mas, pendurado por um fio, gira até que seu centro de massa fique diretamente abaixo do nó.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>Um quadrado de ${f(Ho.s, 1)} m (${f(Ho.mFull)} kg) perde um disco de raio ${f(Ho.r, 1)} m (${f(Ho.mPlug)} kg) em ${xy(Ho.c)}: ${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}, a ${f(Math.hypot(...Ho.cm) * 100, 1)} cm do centro, afastado do buraco.</p>
      <p class="hintline">Clique para separar o L e retirar o disco.</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "Fora do material",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["P total", `${f(r.P)} kg·m/s`], ["energia cinética", `${f(r.K)} J`], ["velocidade do centro de massa", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `As setas cinza são as velocidades: a da bola é quatro vezes mais longa. As setas pretas da quantidade de movimento têm o mesmo comprimento, porque o carrinho tem quatro vezes a massa. A quantidade de movimento reúne massa e velocidade.`,
    facts: () => [["bola: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["carrinho: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["E_c da bola = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["E_c do carrinho = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `Quantidade de movimento antes (direita) e depois (esquerda). A variação Δp = p<sub>depois</sub> − p<sub>antes</sub> é duas vezes mais longa que cada uma e aponta para longe da parede, no mesmo sentido do empurrão da parede. Essa variação é o impulso.`,
    facts: s => { const w = M.wall(s.wall.t); return [["p antes", `+${f(Wl.m * Wl.v)} kg·m/s`], ["p depois", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["tempo de contato", `${f(Wl.tau)} s`], ["força agora", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `As setas cinza são os dois impulsos: idênticos, porque os dois ovos perdem a mesma quantidade de movimento. O que difere é quanto tempo isso leva e, portanto, quão forte precisa ser a força.`,
    facts: () => [["impulso, cada um", `${f(Eg.J, 3)} N·s`], ["travesseiro: J / Δt", `${f(Eg.J / Eg.tauSoft)} N por ${f(Eg.tauSoft)} s`], ["chão: J / Δt", `${f(Eg.J / Eg.tauHard)} N por ${f(Eg.tauHard)} s`], ["razão das forças", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `Acima, as quantidades de movimento antes e depois, ligadas ponta a origem. Cada linha soma o mesmo total azul. A quantidade de movimento do carrinho 2 até muda de sinal; o total não muda em nada.`, facts: collFacts(S) },
  bounce: { text: `Antes: toda a quantidade de movimento está no carrinho 1. Depois: a do carrinho 1 é negativa e a do carrinho 2 é maior que o total. Ponta a origem, as duas linhas ainda somam a mesma seta azul.`, facts: collFacts(B) },
  burst: { text: `Antes: nada. Depois: duas setas iguais e opostas que somam zero. A quantidade de movimento total é zero o tempo todo, então o centro de massa nunca se move.`, facts: collFacts(X) },
  pend: { text: `As linhas tracejadas marcam o ponto mais baixo e o mais alto da subida, separados por Δy. Pelo triângulo, cos θ = (L − Δy)/L, então Δy = L(1 − cos θ). Outras formas de achar v′ após um choque: o bloco desliza até parar em um piso áspero, v′ = √(2μ<sub>c</sub>gΔx); ele comprime uma mola, v′ = √(kΔx²/(m+M)); ele sai voando de uma mesa, v′ = Δx/√(2Δy/g).`,
    facts: s => { const q = M.pend(s.pend.t); return [["v′ após o choque", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ máx", `${deg(Pd.theta)}°`], ["ângulo agora", `${deg(q.th)}°`], ["E_c + U_g agora", `${f(q.K + q.U)} J`], ["uma bala de 10 g em 2.0 kg, mesmo θ", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `A quantidade de movimento do carro aponta para o leste; a do caminhão, para o norte. Ligadas ponta a origem, formam um triângulo retângulo; a hipotenusa azul é o total, que os destroços levam a ${C.angle.toFixed(1)}° ao norte do leste.`,
    facts: () => [["p do carro (leste)", `${k(C.px)} kg·m/s`], ["p do caminhão (norte)", `${k(C.py)} kg·m/s`], ["P total", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `${C.angle.toFixed(1)}° ao norte do leste`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `A gravidade, uma força externa, curva a trajetória de todos, então a quantidade de movimento vertical muda o tempo todo. A explosão é interna: naquele instante, a quantidade de movimento total (azul) é a mesma antes e depois, toda ela agora na metade da frente.`,
    facts: s => { const q = M.shell(s.shell.t); return [["x do centro de massa", `${f(q.cm[0])} m`], ["antes da explosão: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["depois: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["cai em", `${f(Sh.R / 2)} m e ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `Cada fatia é desenhada em seu próprio centro de massa com seu peso d<i>m</i>·<i>g</i> (${cm(W_SCALE)} por newton). Na haste uniforme, os dez pesos são iguais; na outra, eles crescem com <i>x</i>, então poucas fatias mais pesadas à direita equilibram mais fatias mais leves à esquerda. Em torno da lâmina, os torques dos dois lados são iguais.`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["uniforme: cada fatia", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: primeira e última fatia", `${f(sl[0].dm, 3)} kg, ${f(sl.at(-1).dm, 3)} kg`], ["x_cm, uniforme / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["torque das fatias da esquerda", `${f(L, 3)} N·m`], ["torque das fatias da direita", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `Oito faixas em cada uma, todas desenhadas em seu próprio centro de massa com seu peso (${cm(W_PLATE)} por newton). As faixas largas perto da base ou do diâmetro são as mais pesadas, e por isso o ponto de equilíbrio fica mais perto dessa borda do que da ponta oposta.`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["triângulo: M = σbh/2", `${f(Tr.M)} kg`], ["triângulo: faixa mais pesada / mais leve", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["semicírculo: M = σπR²/2", `${f(Se.M)} kg`], ["semicírculo: faixa mais pesada / mais leve", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["8 retângulos: triângulo, semicírculo", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}, ${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["as integrais: h/3, 4R/3π", `${f(Tr.ucm, 3)}, ${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `Separados, cada braço é uma massa pontual em seu próprio centro (os pequenos discos). O centro de massa do L fica na reta entre eles, mais perto do braço mais pesado, e permanece parado enquanto se separam. Retirado, o disco é a massa negativa: o centro do quadrado, o centro do disco e o centro de massa da placa ficam em uma mesma reta, com o ponto de equilíbrio do lado oposto ao do buraco.`,
    facts: () => [["braço A", `${f(Ll.pA.m)} kg em ${xy(Ll.pA.c)} m`], ["braço B", `${f(Ll.pB.m)} kg em ${xy(Ll.pB.c)} m`], ["o L", `${f(Ll.M)} kg em ${xy(Ll.cm)} m`], ["quadrado inteiro − pedaço removido", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["placa furada x_cm, y_cm", `${f(Ho.cm[0], 3)}, ${f(Ho.cm[1], 3)} m`]] },
};
