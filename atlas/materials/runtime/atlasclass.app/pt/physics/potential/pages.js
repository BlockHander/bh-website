// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Energia potencial elétrica", sub: "o trabalho armazenado em um par de cargas",
    body: `
      <p class="lede">Empurre uma carga em direção a outra de mesmo sinal e você realiza trabalho contra a repulsão. Esse trabalho fica armazenado como <b>energia potencial elétrica</b>.</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p><i>U</i> = 0 quando as cargas estão infinitamente afastadas. Trazer +2 nC de ${M.PAIR.r0 * 100} cm até ${M.PAIR.r1 * 100} cm de +4 nC exige ${uJ(Ulike.W)} μJ. Cargas de sinais opostos se atraem, então sua <i>U</i> é <b>negativa</b> e diminui à medida que se aproximam. <i>U</i> é um escalar: os sinais das cargas dão o sinal dela.</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "distância r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "Energia potencial em função da distância para pares de mesmo sinal e de sinais opostos",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "iguais: U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "sinais opostos: U < 0"] }] })}</div>
      <p class="hintline">Clique para ver o caminho em etapas, cada uma somando <i>F</i>Δ<i>r</i>. 1 quadrado = 10 cm; força ${(SC.F * 10).toFixed(1)} cm por μN.</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "Pares de cargas iguais e opostas, se aproximando",
  },
  {
    kicker: '11.1', title: "Montando as cargas", sub: "some todos os pares",
    body: `
      <p class="lede">A energia de um grupo de cargas é o trabalho para trazê-las do infinito, uma de cada vez.</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>nada ali ainda</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>Quatro cargas de +2 nC, <i>a</i> = ${M.SQ.a * 100} cm. Seis pares, em qualquer ordem.</p>
      <div class="charts">${chart({ ...R.square, xlabel: "tempo (s)", ylabel: "U do grupo (μJ)", cursors: [['square']], label: "Energia do grupo conforme as cargas chegam",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">Clique no quadrado para ver seus seis pares.</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "Quatro cargas, seis pares",
  },
  {
    kicker: '11.2', title: "Potencial elétrico", sub: "energia por unidade de carga",
    body: `
      <p class="lede">O <b>potencial</b> <i>V</i> é a energia potencial por unidade de carga, em volts (J/C). Uma carga <i>q</i> colocada ali tem <i>U</i> = <i>qV</i>.</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>Só conta a parte de cada passo d<b><i>s</i></b> ao longo de <b><i>E</i></b>. Com <i>E</i> = ${M.UNI.E} N/C: A → B é perpendicular a <b><i>E</i></b> e soma 0; B → C tem 0.2 m ao longo dele, −${M.UNI.E} × 0.2 = <b>−10 V</b>. A → C em linha reta dá o mesmo. Ao se mover <b>no sentido de</b> <b><i>E</i></b>, <i>V</i> diminui. As folhas claras são <b>equipotenciais</b>, perpendiculares a <b><i>E</i></b>. Para <i>E</i> = 4<i>x</i>: ${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V.</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "distância ao longo de E (cm)", ylabel: "V (volts)", cursors: [['uni']], label: "Potencial em função da distância ao longo do campo", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">Clique para dividir A → C em passos d<b><i>s</i></b>. <b><i>E</i></b>: um quadrado por 25 N/C.</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C; de A a C cai 10 V",
  },
  {
    kicker: '11.3', title: "A colina de potencial", sub: "V = kq/r, e E = −∇V",
    body: `
      <p class="lede">Em torno de uma carga puntiforme só conta a parte radial de cada passo, <b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>Do infinito, ${tex.inline(String.raw`V = kq/r`)}, desenhado como altura para +1 nC. Os círculos são equipotenciais a cada 30 V; ficam mais juntos onde a colina é íngreme. <b><i>E</i></b> aponta morro abaixo, com módulo igual à inclinação: <b><i>E</i></b> = −∇<i>V</i>, ou <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}.</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "distância r (m)", ylabel: "V (volts)", cursors: [['hill']], label: "Potencial em função da distância, com a tangente na sonda",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">Clique para levantar a colina do mapa. Altura: um quadrado por 60 V (arredondada acima de 150 V); <b><i>E</i></b>: um quadrado por kN/C.</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "Altura = potencial; as setas descem a colina",
  },
  {
    kicker: '11.4', title: "O dipolo", sub: "os potenciais se somam como números",
    body: `
      <p class="lede">O potencial é um escalar: para várias cargas, some cada ${tex.inline(String.raw`kq/r`)} com seu sinal. Sem componentes.</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>Isso é ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)} para ±1 nC, a ${2 * M.DIP.a * 100} cm de distância: uma colina ao lado de um poço. Em P, a ${M.DIP.axisX * 100} cm, <i>V</i> = ${f(dipAxis, 1)} V. Todo ponto da mediatriz está à mesma distância das duas cargas, então <i>V</i> = <b>0</b> ali, embora <b><i>E</i></b> não seja. Para duas cargas de mesmo sinal, <i>V</i> na mediatriz não é 0: tem o pico no ponto médio.</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "posição ao longo do eixo (m)", ylabel: "V no eixo (volts)", label: "Potencial ao longo do eixo do dipolo",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P: ${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">Clique para ver a parcela de cada carga em P e P′. Altura: um quadrado por 60 V. Azul: linhas de campo traçadas a partir do modelo.</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "Uma colina, um poço e V = 0 entre eles",
  },
  {
    kicker: '11.5', title: "Um bastão carregado", sub: "some todos os dq",
    body: `
      <p class="lede">Divida uma carga distribuída em pedaços d<i>q</i>, cada um somando ${tex.inline(String.raw`k \,dq/r`)}, e integre.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)}, ${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P, no eixo: ${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′, na mediatriz: ${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>+3 nC ao longo de ${M.ROD.L * 100} cm, valores em <i>a</i> = 10 cm, com ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} de ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)}. Longe, a barra age como uma carga puntiforme (tracejado).</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "distância a da extremidade (m)", ylabel: "V em P (volts)", cursors: [['rod']], label: "Potencial no eixo da barra em função da distância",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">Clique na barra para dividi-la em 12 pedaços d<i>q</i>.</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m; P desliza ao longo do eixo",
  },
  {
    kicker: '11.6', title: "Anel, arco e disco", sub: "quando todo dq está à mesma distância",
    body: `
      <p class="lede">No centro de um anel ou de um arco, todo d<i>q</i> está à mesma distância <i>R</i>, então ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}.</p>
      <table class="data eqs">
        <tr><td>anel, no seu eixo</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>disco, ${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>centro do disco, ${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>Cada um com +2 nC, <i>R</i> = ${M.RING.R * 100} cm. Centros do anel e do semianel: ${f(M.Varc0, 1)} V. Centro do disco: ${f(M.Vdisc(0), 1)} V, o dobro, pois a mesma carga fica mais perto.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "distância z ao longo do eixo (m)", ylabel: "V (volts)", cursors: [['ring'], ['disc', BLUE]], label: "Potencial no eixo de um anel e de um disco",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">Clique no anel, no arco ou no disco para dividi-lo em pedaços d<i>q</i>.</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "kQ/R no centro; P fora, no eixo",
  },
  {
    kicker: '11.7', title: "Esferas carregadas", sub: "condutor e isolante",
    body: `
      <p class="lede">Encontre <b><i>E</i></b> em cada região com a lei de Gauss e depois caminhe desde o infinito: ∞ → <i>R</i> fora, <i>R</i> → <i>r</i> dentro.</p>
      <p>Fora, ambas agem como uma carga puntiforme, ${tex.inline(String.raw`V = kQ/r`)}. Dentro de um <b>condutor</b>, <i>E</i> = 0, então <i>V</i> permanece ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V. Dentro de um <b>isolante</b>, ${tex.inline(String.raw`E = kQr/R^3`)} continua somando:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V no centro (+2 nC, <i>R</i> = ${M.SPH.R * 100} cm). <i>V</i> nunca dá saltos.</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (volts)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "Potencial em função de r para as duas esferas",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">Clique em uma esfera para ver <b><i>E</i></b> ao longo do caminho. Hastes: um quadrado por 150 V; <b><i>E</i></b>: um quadrado por 2.5 kN/C.</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "Caminhando desde 40 cm",
  },
  {
    kicker: '11.8', title: "O elétron-volt", sub: "energia a partir de uma diferença de potencial",
    body: `      <p class="lede">Deixe uma carga se mover: a energia potencial se transforma em cinética, e a energia mecânica se conserva.</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>Um próton desce “o morro” com <b><i>E</i></b> de 7 V a 1 V; um elétron vai no sentido oposto. Cada um ganha ${M.ACC.dV} <b>eV</b> (1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J, um <i>e</i> através de 1 V), mas o elétron é ${Math.round(M.M_P / M.M_E)} vezes mais leve:</p>
      <table class="data">
        <tr><th></th><th>próton</th><th>elétron</th></tr>
        <tr><td>velocidade final</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>tempo para atravessar 6 cm</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "distância da placa de 7 V (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "Energia cinética em função da posição para o próton e o elétron",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "próton →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← elétron"] }] })}</div>
      <p class="hintline">Cada um, desacelerado, atravessa em ${M.ACC.run} s. Clique para ver as forças e as imagens estroboscópicas. 1 quadrado = 1 cm; <b><i>E</i></b>: um quadrado para cada 50 V/m.</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "Desce 6 V e sobe 6 V: 6 eV cada",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["separação r", `${f(a.r * 100, 1)} cm`], ["iguais: F sobre +2 nC", `${f(a.F * 1e6)} μN, para longe`], ["iguais: U", `${uJ(a.U)} μJ`], ["iguais: trabalho realizado até agora", `${uJ(a.W)} μJ`], ["opostas: U", `${uJ(b.U)} μJ`], ["opostas: trabalho realizado até agora", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `Os fantasmas marcam o caminho em passos de 5 cm, cada um com a força elétrica naquele ponto. A força cresce como 1/<i>r</i>², então cada passo custa mais que o anterior; o total, ${tex.inline(String.raw`-\int F\,dr`)}, é a variação de <i>U</i>. No par de cargas de mesmo sinal, você empurra contra a força (trabalho positivo); no par de sinais opostos, a força é que puxa e você a segura (trabalho negativo).`, facts: pairFacts },
  square: { text: `As seis ligações são os seis pares. Cada uma armazena ${tex.inline(String.raw`kq^2/r`)}: os quatro lados em <i>r</i> = <i>a</i>, as duas diagonais em ${tex.inline(String.raw`\sqrt{2}\,a`)}. A soma delas é a energia do conjunto.`,
    facts: s => { const st = M.square(s.square.t); return [["cargas no lugar", `${st.n} de 4`], ["U agora", `${uJ(st.U)} μJ`], ["cada lado kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["cada diagonal kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["todos os seis", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C dividido em quatro passos d<b><i>s</i></b> (preto). Só a parte cinza d<i>x</i>, ao longo de <b><i>E</i></b>, conta: <b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>. Quatro passos de 5 cm reduzem o potencial em 2.5 V. A parte lateral de cada passo segue uma equipotencial e não soma nada, por isso o caminho não importa.`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["cada passo: −E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C, quatro passos", "−10.00 V"], ["carga em", `x = ${f(r.p[0] * 100, 1)} cm`], ["V ali", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `A superfície se ergue do mapa no chão. Cada curva de nível cai sobre o seu círculo equipotencial: uma equipotencial é um caminho em nível ao redor do morro. As setas azuis de <b><i>E</i></b> cruzam os círculos em ângulo reto, apontando morro abaixo, e são maiores onde os círculos se aglomeram.`,
    facts: s => { const r = M.hillProbe(s.clock); return [["sonda em r", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["inclinação −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `Em cada ponto, o traço vermelho é o ${tex.inline(String.raw`kq/r`)} da carga de +1 nC, o azul é o da carga de −1 nC, e o preto é a soma deles. No eixo, vence o −q mais próximo. Na mediatriz P′, os dois se cancelam exatamente: <i>V</i> = 0, e o traço preto desaparece.`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P: devido a +q", `${f(v1, 1)} V`], ["P: devido a −q", `${f(v2, 1)} V`], ["P: total", `${f(v1 + v2, 1)} V`], ["P′: ±q cada", `±${f(w, 1)} V`], ["P′: total", "0 V"]]; } },
  rod: { text: `A haste como ${12} fatias de d<i>q</i> = λΔ<i>x</i> = 0.25 nC, cada uma uma carga pontual. Cada fatia envia ${tex.inline(String.raw`k \,dq/r`)} a P e a P′; as linhas são essas distâncias <i>r</i>. Doze fatias já chegam perto da integral.`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P: distância a", `${f(a * 100, 1)} cm`], ["P: kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P: soma de 12 fatias", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′: forma fechada", `${f(rodB, 1)} V`], ["P′: soma de 12 fatias", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `Dezesseis pedaços de 0.125 nC, todos à mesma distância ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)} de P, então a soma é simplesmente <i>kQ</i> dividido por essa distância.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P em z", `${f(z * 100, 1)} cm`], ["cada pedaço vale", `a ${f(Math.hypot(M.RING.R, z) * 100, 1)} cm de distância`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["soma de 16 pedaços", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `Um semianel, oito pedaços de 0.25 nC, todos a ${M.ARC.R * 100} cm do centro C. A abertura do arco não importa, só a carga total: ${tex.inline(String.raw`V_c = kQ/R`)}. (O campo em C dependeria da forma; o potencial não.)`,
    facts: () => [["cada pedaço", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["oito pedaços", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `Cinco anéis, afastados uns dos outros. Cada um é um anel de carga d<i>q</i> = σ · 2π<i>r</i> d<i>r</i> a uma distância ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)} de P; os anéis externos têm mais carga, mas ficam mais longe. Somá-los é a integral em <i>r</i>.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P em z", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["soma de 5 anéis", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `O caminho de entrada, em dois trechos. De ∞ até <i>R</i>, o campo é ${tex.inline(String.raw`kQ/r^2`)} (azul) e <i>V</i> sobe até ${tex.inline(String.raw`kQ/R`)}. Dentro, <i>E</i> = 0: sem setas, nada a somar, então <i>V</i> permanece constante. O condutor inteiro é uma única equipotencial.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["sonda em r", `${f(r * 100, 1)} cm`], ["E nesse ponto", `${f(M.Econd(r), 0)} N/C`], ["V ali", `${f(M.Vcond(r), 1)} V`], ["∞ → R acrescenta", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 acrescenta", "0 V"]]; } },
  insulator: { text: `O mesmo caminho. Fora, o mesmo campo ${tex.inline(String.raw`kQ/r^2`)}. Dentro, o campo diminui em direção ao centro como ${tex.inline(String.raw`kQr/R^3`)} (só conta a carga dentro de <i>r</i>), mas não é zero, então <i>V</i> continua subindo, mais ${tex.inline(String.raw`kQ/2R`)} até o centro.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["sonda em r", `${f(r * 100, 1)} cm`], ["E nesse ponto", `${f(M.Eins(r), 0)} N/C`], ["V ali", `${f(M.Vins(r), 1)} V`], ["∞ → R acrescenta", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 acrescenta", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `A mesma força <i>eE</i> atua em cada uma, em sentidos opostos: as cargas positivas são empurradas ao longo de <b><i>E</i></b>, as negativas contra ele. As imagens estroboscópicas, separadas por intervalos de tempo iguais, se afastam à medida que cada uma acelera. Forças iguais ao longo de distâncias iguais: trabalhos iguais, 6 eV cada.`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["força eE em cada um", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["próton: V, K", `${f(p.V)} V, ${f(M.eV(p.K))} eV`], ["próton: v", `${f(p.v / 1000, 1)} km/s`], ["elétron: V, K", `${f(e.V)} V, ${f(M.eV(e.K))} eV`], ["elétron: v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};
