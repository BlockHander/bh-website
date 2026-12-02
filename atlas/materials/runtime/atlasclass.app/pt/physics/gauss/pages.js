// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `Setas: ${f(s, 1)} quadrado${s === 1 ? '' : 's'} por kN/C. Um quadrado da grade vale 10 cm.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const cs = [cursor, ...cursors].filter(Boolean).map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  flux: { x0: 0, x1: 180, y0: -80, y1: 80 },
  point: { x0: 0, x1: 26, y0: 0, y1: 2 },
  line: { x0: 0, x1: 22, y0: 0, y1: 0.8 },
  sheet: { x0: -15, x1: 15, y0: -0.5, y1: 0.5 },
  sphere: { x0: 0, x1: 26, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 17, y0: 0, y1: 0.8 },
  cage: { x0: -40, x1: 40, y0: 0, y1: 3.2 },
};
const kE = fn => r => fn(r / 100) / 1000;     // r in cm → E in kN/C
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "Intensidade do campo em função da distância ao centro",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Fluxo elétrico", sub: "quanto campo atravessa a superfície",
    body: `
      <p class="lede">O <b>fluxo</b> Φ de um campo através de uma superfície mede quanto do campo a atravessa. Conte as linhas de campo que furam a superfície.</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>O vetor área <b>A</b> é perpendicular à superfície e tem o módulo da sua área; θ é o ângulo entre <b>E</b> e <b>A</b>. Campo maior, área maior ou mais de frente: mais fluxo. Unidade: N·m²/C.</p>
      <p>Este quadrado de ${f(M.FLUX.side * 100, 0)} cm gira em um campo uniforme de ${f(M.FLUX.E / 1000, 1)} kN/C. De frente, Φ = ${f(M.FLUX.max, 0)} N·m²/C; de lado, 0; girado além de 90°, negativo. Através de qualquer superfície <i>fechada</i>, o fluxo de um campo uniforme é 0.</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "Fluxo em função do ângulo", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline">Clique no quadrado para decompor <b>E</b>. ${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Um quadrado girando em um campo uniforme",
  },
  {
    kicker: '10.1', title: "Lei de Gauss", sub: "fluxo que sai = carga no interior",
    body: `
      <p class="lede">Através de qualquer superfície <b>fechada</b>, o fluxo total para fora é a carga interna dividida por ε<sub>0</sub>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> aponta para fora. A esfera se expande e se contrai, mas Φ continua ${f(M.POINT.flux, 0)} N·m²/C: <i>E</i> diminui como ${tex.inline(String.raw`1/r^2`)}, e a área 4π<i>r</i>² cresce como <i>r</i>². Nela, <b>E</b> ∥ d<b>A</b> e <i>E</i> é constante, então</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>que é a lei de Coulomb. A caixa não contém carga: toda linha que entra também sai, então seu fluxo é zero.</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "Campo de uma carga pontual em função da distância", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">Clique na esfera para ver d<b>A</b> e na caixa para ver cada face. ${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC, duas superfícies fechadas`,
  },
  {
    kicker: '10.2', title: "Uma linha de carga", sub: "um cilindro em volta dela",
    body: `
      <p class="lede">Uma linha infinita com carga λ por metro. Por simetria, <b>E</b> aponta radialmente para fora da linha; por isso, envolva-a com um cilindro coaxial de raio <i>r</i> e comprimento <i>L</i>.</p>
      <p>Divida a superfície em duas bases e uma lateral curva. Nas bases, <b>E</b> ⊥ d<b>A</b>: não há fluxo. Na lateral, <b>E</b> ∥ d<b>A</b> e <i>E</i> é constante:</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> se cancela, e o campo diminui como ${tex.inline(String.raw`1/r`)}, mais devagar que o de uma carga puntiforme. Aqui λ = ${nC(M.LINE.lam)} nC/m, então <i>E</i> = ${f(M.lineE(0.1), 0)} N/C a 10 cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "Campo de uma linha de carga em função da distância", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">Clique no cilindro para retirar as bases. ${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "Bases e lateral",
  },
  {
    kicker: '10.3', title: "Planos e placas", sub: "uma caixa cilíndrica atravessando a superfície",
    body: `
      <p class="lede">Uma caixa de pílula atravessa cada superfície. Sua lateral é paralela a <b>E</b>, então só as bases têm fluxo, e a carga interna é σ<i>A</i>.</p>
      <table class="data">
        <tr><th></th><th>lâmina não condutora</th><th>placa metálica</th></tr>
        <tr><td>fluxo para fora de</td><td>as duas bases: ${tex.inline(String.raw`2EA`)}</td><td>uma base: ${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>logo <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>Dentro do metal <i>E</i> = 0, então a base interna da placa não tem fluxo. Aqui σ = ${nC(M.SHEET.sigma)} nC/m² é a carga por área na lâmina e em <i>cada face</i> da placa. Nenhum dos campos depende da distância: são uniformes.</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "altura acima do meio (cm)", ylabel: "E (kN/C, para cima)", label: "Campo em função da altura para a lâmina e a placa",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">Clique em qualquer uma para abrir sua caixa de pílula. ${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "Um plano e uma placa metálica",
  },
  {
    kicker: '10.4', title: "Uma esfera metálica", sub: "por dentro e por fora",
    body: `
      <p class="lede">Em um condutor, a carga se distribui pela <b>superfície</b>. Uma esfera gaussiana dentro do metal não envolve nenhuma carga.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>Fora, a esfera age como uma carga puntiforme no seu centro. O campo salta de 0 para ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C na superfície. Aqui <i>Q</i> = ${nC(M.SPH.Q)} nC e <i>R</i> = ${f(M.SPH.R * 100, 0)} cm. Um pedaço em cunha foi retirado para você ver o interior.</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">Clique na esfera para ver o que a esfera gaussiana envolve. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "Carga somente na superfície",
  },
  {
    kicker: '10.5', title: "Esfera isolante", sub: "carga em todo o volume",
    body: `      <p class="lede">Em um isolante, a carga permanece parada: aqui, distribuída uniformemente pelo volume, ${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³.</p>
      <p>No interior, <i>q</i><sub>int</sub> = ρ⁴⁄₃π<i>r</i>³: use <i>r</i> pequeno no interior e <i>R</i> grande no exterior.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)}, no interior</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)}, no exterior</td></tr>
      </table>
      <p><i>E</i> cresce linearmente até um pico na superfície e depois diminui como ${tex.inline(String.raw`1/r^2`)}. No exterior, coincide com o da esfera metálica (mesma <i>Q</i>, <i>R</i>). Se for oca, <i>E</i> = 0 na cavidade.</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">Clique na esfera para ver a carga envolvida. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "E ∝ r por dentro, 1/r² por fora",
  },
  {
    kicker: '10.6', title: "Bastões carregados", sub: "metálico e isolante",
    body: `
      <p class="lede">Duas hastes longas de raio <i>R</i> = ${f(M.ROD.R * 100, 0)} cm, cada uma com λ = ${nC(M.ROD.lam)} nC por metro. Cada uma recebe um cilindro coaxial; suas bases não têm fluxo.</p>
      <table class="data">
        <tr><th></th><th>metal (σ na superfície)</th><th>isolante (ρ no interior)</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>Dentro do isolante, <i>q</i><sub>int</sub> = ρπ<i>r</i>²<i>L</i> e ${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}. Fora, ambos são simplesmente ${tex.inline(String.raw`2k\lambda/r`)}, de novo a linha de carga. Uma haste ou esfera isolante oca tem <i>E</i> = 0 na cavidade.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "Campos dos bastões em função da distância", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">Clique em uma haste para ver o que seu cilindro envolve. ${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "Metal à esquerda, isolante à direita",
  },
  {
    kicker: '10.7', title: "Carga distribuída de forma desigual", sub: "ρ(r) = br",
    body: `      <p class="lede">Quando ρ varia com <i>r</i>, some cascas finas, cada uma contendo ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i>.</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>No interior, ${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}. No exterior, ${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}. Aqui <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴: os mesmos ${nC(M.SPH.Q)} nC.</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>E no interior ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">Os pontos de carga ficam mais esparsos em direção ao centro. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "Mais denso perto da superfície",
  },
  {
    kicker: '10.8', title: "Condutores", sub: "em equilíbrio: a gaiola de Faraday",
    body: `      <p class="lede">Quando as cargas em um condutor param de se mover:</p>
      <ol class="rules">
        <li><i>E</i> = 0 em todo o interior do metal.</li>
        <li>Qualquer carga em excesso fica na superfície.</li>
        <li>Logo fora, <b>E</b> é perpendicular à superfície, com ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}.</li>
        <li>Uma cavidade interna, sem carga dentro, não tem campo: uma <b>gaiola de Faraday</b>.</li>
      </ol>
      <p>Esta casca neutra está em um campo uniforme de ${f(M.CAGE.E0 / 1000, 1)} kN/C. Os elétrons se acumulam à esquerda, deixando a direita positiva; o campo deles anula <b>E</b><sub>0</sub> no interior e curva as linhas para encontrarem a superfície perpendicularmente. (Com uma corrente passando, <i>E</i> em um fio não é zero.)</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "Campo ao longo do eixo que atravessa a casca", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">Clique na casca para ver uma superfície gaussiana no metal. ${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "Não há campo dentro da casca",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["Raio gaussiano r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>int</sub>", `${nC(model.qenc(r))} nC`], ["fluxo q<sub>int</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = fluxo / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["Raio gaussiano r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["cilindro de comprimento L", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>int</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>int</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> se divide em uma parte ao longo de <b>A</b>, <i>E</i> cos θ, e uma parte contida na superfície, <i>E</i> sen θ, que passa rente sem atravessar. Só a primeira carrega fluxo. De outro modo: a sombra do quadrado ao longo do campo tem área <i>A</i> cos θ (tracejada).`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `Cada pequeno elemento d<b>A</b> (preto) aponta para fora, ao longo de <b>E</b> (azul). Então <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i> em cada elemento e, como <i>E</i> é igual em toda a esfera, ${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}.`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `As seis faces separadas, cada uma com seu próprio fluxo em N·m²/C, somado numericamente a partir do campo da carga. Fluxo entrando (−) pela face mais próxima da carga, fluxo saindo (+) pelas outras cinco. A soma é zero: a caixa não envolve carga.`,
    facts: () => { const b = M.boxFaces(); return [["face próxima (entrando)", `${f(b[1], 1)} N·m²/C`], ["face distante", `${f(b[0], 1)} N·m²/C`], ["quatro lados", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `As tampas saem. Na tampa, o campo é paralelo a ela (setas cinzas), então <b>E</b> ⊥ d<b>A</b> e nenhum fluxo a atravessa. Todo o fluxo sai pela lateral curva, onde <b>E</b> ∥ d<b>A</b>.`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["área lateral 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["fluxo através da lateral", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `As tampas se levantam. Cada uma carrega <i>EA</i> para fora; a lateral não carrega nada. ${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)}, portanto ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)}, qualquer que seja a altura da caixa de pílula.`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["área da tampa A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>int</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `A tampa interna está no metal, onde <i>E</i> = 0, então só a tampa externa carrega fluxo: ${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}. Mesmo σ da lâmina, o dobro do campo.`,
    facts: () => [["σ em cada face", `${nC(M.PLATE.sigma)} nC/m²`], ["E no metal", '0'], ["E fora = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `O metal desaparece. No interior, a esfera gaussiana não envolve nada: sem fluxo, sem campo. Quando ela fica maior que o metal, envolve toda a carga <i>Q</i> (casca vermelha) e <i>E</i> = <i>kQ</i>/<i>r</i>².`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `A bola vermelha é a carga envolvida pela esfera gaussiana. No interior, ela cresce como <i>r</i>³ enquanto a área cresce como <i>r</i>², então <i>E</i> cresce como <i>r</i>. No exterior, ela para em <i>Q</i>.`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `A bola vermelha é a carga envolvida, agora π<i>br</i>⁴: as cascas externas têm mais carga, então ela cresce rápido, como <i>r</i>⁴, e <i>E</i> = <i>q</i><sub>int</sub>/(4π<i>r</i>²ε<sub>0</sub>) cresce como <i>r</i>².`, facts: sphereFacts(M.nSphere) },
  crod: { text: `O metal desaparece. Um cilindro gaussiano dentro do metal não envolve carga. Fora, ele envolve σ · 2π<i>RL</i> (vermelho), e <i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub>.`, facts: rodFacts(M.cRod) },
  irod: { text: `O núcleo vermelho é a carga dentro do cilindro gaussiano, ρπ<i>r</i>²<i>L</i> enquanto <i>r</i> &lt; <i>R</i>. Divida por ε<sub>0</sub> e pela área lateral 2π<i>rL</i>: <i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>.`, facts: rodFacts(M.iRod) },
  cage: { text: `Uma esfera gaussiana desenhada dentro do metal (tracejada). <i>E</i> = 0 nela, então não envolve carga líquida: sem carga na parede interna e sem campo na cavidade. As setas na superfície são perpendiculares a ela: entrando no lado −, saindo no lado +.`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["σ no polo +", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["E no polo = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["E na cavidade", '0'], ["carga líquida na casca", '0']] },
};
