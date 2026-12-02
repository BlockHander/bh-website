// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `Altura: um quadrado da grade para cada ${f(1 / HS, 0)} V.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: "Capítulo 13", title: "Corrente", sub: "carga em movimento",
    body: `
      <p class="lede">Uma bateria mantém dois terminais com uma diferença de potencial fixa. Ligue-os com um fio e um campo dentro do metal empurra suas cargas livres: uma <b>corrente</b>.</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s, contada como se a carga <i>positiva</i> se movesse; os elétrons se deslocam no sentido oposto. Um trecho de comprimento Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> contém <i>nqA</i>Δ<i>x</i>, e toda essa carga atravessa <i>A</i> em Δ<i>t</i>. Em geral, ${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)}.</p>
      <table class="data">
        <tr><td>1 A em 1 mm² de cobre: <i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>velocidade de deriva <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>Cada elétron acelera, colide com um íon, para e recomeça (o modelo de Drude), com média <i>v</i><sub>d</sub>: ${f(CU.hours, 1)} h por metro. Mesmo assim a lâmpada acende na hora, porque o campo se propaga rapidamente pelo fio.</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "tempo (colisões)", ylabel: "velocidade de um elétron / v_d", cursors: ['drude'], label: "Velocidade em dente de serra de um elétron, com média igual à velocidade de deriva",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">Clique no fio para ver o trecho que atravessa <i>A</i>. Desenhado ${MAG}× maior que o real; deriva ${SPEEDUP}× mais rápida que a real.</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Os elétrons se deslocam contra o sentido da corrente",
  },
  {
    kicker: '13.1', title: "Resistência", sub: "longo e fino resiste mais",
    body: `
      <p class="lede">A <b>resistência</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)}, em ohms (V/A), mede a dificuldade de fazer passar uma corrente por algo.</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>O material define a <b>resistividade</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)} (cobre ${sci(M.RHO.copper, 2)}, nicromo ${sci(M.RHO.nichrome, 2)} Ω·m); a forma define <i>L</i>/<i>A</i>. O dobro do comprimento: dois pedaços em série, o dobro de <i>R</i>. O dobro do diâmetro: quatro fios lado a lado, um quarto de <i>R</i>.</p>
      <p>Fios de nicromo de ${f(M.RES.dThin * 1e3, 1)} e ${f(M.RES.dThick * 1e3, 1)} mm de diâmetro, com 1.5 V em cada um. Os portadores se deslocam com a mesma velocidade nos dois (mesma ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)}); o fio grosso tem quatro vezes mais portadores.</p>
      <div class="charts">${chart({ ...R.res, xlabel: "comprimento L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "Resistência em função do comprimento para dois diâmetros",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">Clique para dividir o fio grosso em quatro. Comprimentos ${LEN_SCALE * 100} cm por metro; espessura ampliada.</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "Mesmos 1.5 V, formatos diferentes",
  },
  {
    kicker: '13.2', title: "Lei de Ohm", sub: "V = IR",
    body: `
      <p class="lede">Para um condutor ôhmico, a corrente é proporcional à tensão entre seus terminais; a razão entre elas é a resistência.</p>
      <p>Parta da lei de Ohm no metal, <i>J</i> = σ<i>E</i>, com ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} ao longo de um fio:</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.E} V sobre ${M.OHM.R} Ω produzem ${f(ohmI, 1)} A. Cada ponto é desenhado na altura do seu potencial: a bateria eleva a carga em ${M.OHM.E} V, os fios ideais ficam nivelados e o resistor é uma rampa descendente. Ao seguir a corrente por um resistor, você <i>perde</i> potencial.</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "Corrente em função da tensão para um resistor de 3 ohms: uma reta",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "inclinação 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V, ${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">Clique para ver o campo no resistor. ${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "Sobe pela bateria, desce pelo resistor",
  },
  {
    kicker: '13.3', title: "Potência", sub: "P = IΔV",
    body: `
      <p class="lede">Cada coulomb ganha Δ<i>V</i> joules na bateria e os cede no resistor, como calor e, numa lâmpada, como luz.</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>As duas últimas usam Δ<i>V</i> = <i>IR</i>: <i>I</i>²<i>R</i> quando você conhece a corrente (série), ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)} quando conhece a tensão (paralelo). Unidade: o watt, J/s.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>Energia <i>E</i> = <i>Pt</i>: ${f(bulbP * M.BULB.run, 0)} J a cada ${M.BULB.run} s.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "tempo (s)", ylabel: "energia (J)", cursors: ['energy'], label: "Energia fornecida em função do tempo: uma reta de inclinação P", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "inclinação P = 6 W"] }] })}</div>
      <p class="hintline">Clique na lâmpada para retirar o vidro.</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "Seis watts de calor e luz",
  },
  {
    kicker: '13.4', title: "Fem", sub: "uma bateria real",
    body: `
      <p class="lede">A <b>fem</b> ℰ é a energia que a química da bateria dá a cada coulomb. Não é uma força, apesar do nome.</p>
      <p>Uma bateria real tem <b>resistência interna</b> <i>r</i>, e a corrente perde <i>Ir</i> dentro dela:</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>Aqui ℰ = ${M.CELL.E} V, <i>r</i> = ${M.CELL.r} Ω, e a <i>R</i> da lâmpada varia de ${M.CELL.Rmin} a ${M.CELL.Rmax} Ω. Mais corrente, menor tensão nos terminais, e <i>I</i>²<i>r</i> aquece a bateria. A lâmpada recebe ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)}; ${tex.inline(String.raw`\frac{dP}{dR} = 0`)} em <i>R</i> = <i>r</i>, onde ela brilha mais: ${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}.</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "carga R (Ω)", ylabel: "potência na lâmpada (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "Potência na carga em função da resistência da carga, com máximo em R = r",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">Clique na bateria para abri-la. ${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "Fem de 12 V, resistência interna de 2 Ω",
  },
  {
    kicker: '13.5', title: "Série e paralelo", sub: "um só caminho, ou lado a lado",
    body: `
      <p class="lede">Em <b>série</b>, a corrente tem um só caminho, então é a mesma em cada resistor e as tensões se somam. Em <b>paralelo</b>, cada ramo liga os mesmos dois pontos, então a tensão é a mesma e as correntes se somam.</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>série, 9 V</th><th>paralelo, 9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>Mais resistores em série aumentam <i>R</i><sub>eq</sub>; mais em paralelo a diminuem, para menos que o menor ramo. Em paralelo, os pontos aceleram ao longo dos trilhos, onde as correntes dos ramos se reúnem.</p>
      <p class="hintline">Clique em qualquer circuito para elevá-lo. Velocidade dos pontos ∝ corrente (${f(K_DOT.parallel / K_DOT.series, 1)}× mais rápido por ampère em paralelo).</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω e 4 Ω; 2, 4 e 6 Ω",
  },
  {
    kicker: '13.6', title: "Associações", sub: "simplifique e depois volte passo a passo",
    body: `
      <p class="lede">Um circuito com partes em série e em paralelo se reduz, passo a passo, a um único resistor equivalente. Depois, volte atrás para achar cada tensão e corrente.</p>
      <ol class="rules">
        <li>R<sub>2</sub>, R<sub>4</sub> e R<sub>5</sub> são percorridos pela mesma corrente: em série, 4 + 2 + 2 = ${M.COMBO.R245} Ω.</li>
        <li>R<sub>3</sub> e esses ${M.COMBO.R245} Ω ligam os mesmos dois pontos: em paralelo, ${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}.</li>
        <li>R<sub>1</sub> em série com eles: <i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω, então <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A.</li>
      </ol>
      <table class="data">
        <tr><th>voltando</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub> (parte em paralelo)</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>Todas as etapas puxam os mesmos 2.5 A: é isso que "equivalente" significa. (O organizador escreve R<sub>245</sub> = 10 Ω e 3.667 Ω; como está rotulado, 4 + 2 + 2 = 8 Ω.)</p>
      <p class="hintline">Clique no circuito completo (1) para elevá-lo.</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "Cinco resistores em um",
  },
  {
    kicker: '13.7', title: "Regras de Kirchhoff", sub: "carga e energia se conservam",
    body: `
      <p class="lede">Duas baterias em ramos diferentes não se reduzem a um só resistor. As duas regras de Kirchhoff sempre funcionam.</p>
      <ul class="rules"><li><b>Regra dos nós</b> (a carga se conserva): entra = sai. Em A, <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>.</li>
        <li><b>Regra das malhas</b> (a energia se conserva): ${tex.inline(String.raw`\sum \Delta V = 0`)} em qualquer malha. Com a corrente por um resistor, −<i>IR</i>; por uma bateria, de − para +, +ℰ.</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>Assim, <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A, <i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A, <i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A, as respostas do organizador. Elas exigem o polo + da bateria de 6 V embaixo, como desenhado aqui. A folha dele desenha o + em cima: então a malha 2 tem −6 e <i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A, com a corrente no outro sentido.</p>
      <p class="hintline">Clique para elevá-lo e percorrer cada malha. ${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃; ΣΔV = 0 em cada malha",
  },
  {
    kicker: '13.8', title: "Circuitos RC", sub: "carga e descarga",
    body: `
      <p class="lede">Em <b>a</b>, a bateria carrega o capacitor através de <i>R</i>; em <b>b</b>, o capacitor empurra a corrente de volta por <i>R</i> até se esvaziar.</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(Separando: ${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}.) ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}. τ = <i>RC</i> = ${f(RC.tau, 1)} s: após um τ, <i>q</i> é 63.2% de ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC e <i>I</i> é 36.8% de ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA. Na descarga, <i>q</i> = <i>Q</i><sub>máx</sub>e<sup>−<i>t</i>/<i>RC</i></sup>.</p>
      <p>Vazio, um capacitor age como um fio; cheio, como uma interrupção. Da energia <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ fornecida pela bateria, metade fica armazenada e metade vira calor.</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "tempo (s)", ylabel: "% do máximo", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "Carga e corrente em função do tempo durante a carga e a descarga",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">Clique para elevá-lo: Δ<i>V</i><sub>R</sub> diminui enquanto Δ<i>V</i><sub>C</sub> cresce.</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ, 100 µF: τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `A placa azul é o fio entre <i>A</i> e uma distância Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> a montante. Todo elétron nela cruza <i>A</i> em Δ<i>t</i>, então a carga que passa por <i>A</i> é <i>nqA</i>Δ<i>x</i> e a corrente é <i>nqAv</i><sub>d</sub>.`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["comprimento da fatia Δx", `${f(dx * 1e3, 2)} mm (desenhado com 1.5 unidades)`], ["tempo para atravessar Δt = Δx/v_d", `${f(dt, 1)} s`], ["carga nela nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["tempo entre colisões", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `O fio grosso se separa em quatro fios finos, cada um igual ao fio fino. Quatro caminhos iguais lado a lado conduzem quatro vezes a corrente com a mesma tensão: um quarto da resistência.`,
    facts: s => { const L = M.resLength(s.clock); return [["comprimento L", `${f(L)} m`], ["fino: R = ρL/A", `${f(M.rThin(L))} Ω, I ${f(1.5 / M.rThin(L))} A`], ["grosso: R/4", `${f(M.rThick(L))} Ω, I ${f(1.5 / M.rThick(L))} A`], ["ρ (nicromo)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `Setas azuis: o campo no resistor, apontando para baixo na rampa. Nos fios ideais não há rampa, então não é preciso campo: resistência zero, tensão zero. Todos os ${M.OHM.E} V são gastos no resistor.`,
    facts: () => [["elevação na bateria", `+${M.OHM.E} V`], ['wires', "0 V"], ["queda no resistor IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["ao longo da malha", "0 V"]] },
  bulb: { text: `Sob o vidro há uma espiral de fio fino de tungstênio: um resistor que esquenta o bastante para brilhar. A lâmpada nada mais é que ${M.BULB.R} Ω no circuito.`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["energia até agora E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `Por dentro: uma fem ideal de ${M.CELL.E} V e um resistor de ${M.CELL.r} Ω em série. Elevada, a bateria eleva a carga em ${M.CELL.E} V e o resistor interno retira <i>Ir</i> antes do terminal.`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["carga R", `${f(R)} Ω`], ["corrente I = ℰ/(R + r)", `${f(I)} A`], ["perdida internamente Ir", `${f(I * M.CELL.r)} V`], ["ΔV nos terminais = ℰ − Ir", `${f(M.terminalV(I))} V`], ["potência da lâmpada", `${f(M.loadP(R))} W`], ["dissipada internamente I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `Elevada, a bateria eleva 9 V e a corrente desce duas rampas em sequência: 3 V no de 2 Ω, 6 V no de 4 Ω. Resistor maior, parcela maior da tensão.`,
    facts: () => [['R_eq', "6 Ω"], ["I (em todo o circuito)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `Elevado, o trilho esquerdo fica em 9 V e o direito em 0 V, então cada ramo tem a queda total de 9 V. Cada um recebe sua corrente, ΔV/R; os trilhos conduzem a soma.`,
    facts: () => [["ΔV em cada ramo", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `Elevado: 5 V em R<sub>1</sub>, depois os 4 V restantes de duas formas ao mesmo tempo: de uma vez em R<sub>3</sub>, ou em três passos de 2, 1 e 1 V em R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub>.`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["corrente da bateria", "2.5 A"], ["em R₁", "5.0 V"], ["em R₃", "4.0 V, 2.0 A"], ["R₂, R₄, R₅", "2.0, 1.0, 1.0 V a 0.5 A"]] },
  kirch: { text: `Elevado, cada ponto fica em seu potencial. A bola azul percorre a malha 1 e depois a malha 2, somando cada subida e queda. Ela sempre volta ao ponto de partida: ΣΔV = 0.`,
    facts: s => [["V em A", `${f(kr.V.a)} V`], ["V em B", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["percorrendo a malha", `${s.walk.loop}`], ["ΣΔV até aqui", `${f(s.walk.sum)} V`]] },
  rc: { text: `Elevado: a bateria eleva 12 V; a rampa do resistor é <i>IR</i>, o degrau do capacitor é <i>q</i>/<i>C</i>. Na carga, a parcela do resistor diminui enquanto a do capacitor cresce; juntas, sempre somam 12 V. Na descarga, a bateria é retirada e o degrau do capacitor impulsiona a corrente de volta.`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a: carregando" : "b: descarregando"], ["t desde a comutação", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC (${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["armazenada q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};
