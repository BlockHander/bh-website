// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  magnet: { x0: -40, x1: 40, y0: 0, y1: 300 },
  rhr: { x0: 0, x1: 180, y0: 0, y1: 2 },
  cyclo: { x0: 0, x1: 2.5, y0: 0, y1: 3 },
  selector: { x0: 0, x1: 2, y0: -2, y1: 2 },
  loop: { x0: 0, x1: 180, y0: -0.08, y1: 0.08 },
  ampere: { x0: 0, x1: 15, y0: 0, y1: 400 },
  ring: { x0: 0, x1: 36, y0: 0, y1: 45 },
  wires: { x0: 0, x1: 40, y0: 0, y1: 2 },
  solenoid: { x0: -40, x1: 40, y0: 0, y1: 300 },
};

// the closed surface round the magnet's N end, summed once
export const MAGFLUX = M.boxFlux(M.magnetB, M.MAG_BOX.c, M.MAG_BOX.h, 60);
const BC = M.magnetB([0, 0, 0])[0], SOLC = M.solB([0, 0, 0])[0];
const slow = c => sci(c, 1);

export const PAGES = [
  {
    kicker: "Capítulo 14", title: "Campos magnéticos", sub: "produzido por cargas em movimento",
    body: `
      <p class="lede">Um <b>campo magnético</b> <b>B</b> é criado por cargas em movimento: uma corrente ou os elétrons em rotação dentro de um ímã. Ele é medido em tesla (1 T = 10<sup>4</sup> gauss).</p>
      <p>Fora de um ímã, as linhas vão de N para S; dentro, de S de volta para N, de modo que toda linha se fecha sobre si mesma. Não existem monopolos magnéticos (corte um ímã e você obtém dois ímãs), então, através de qualquer superfície fechada:</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>Este ímã de ${f(M.MAG.L * 100, 0)} cm é desenhado como Ampère o imaginava, uma folha de corrente ao redor de suas laterais. Cada linha é traçada a partir da soma de Biot–Savart dessa corrente.</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "x ao longo do eixo (cm)", ylabel: "B (mT)", label: "Campo ao longo do eixo do ímã", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">Clique no ímã para ver uma caixa fechada ao redor do polo N. Um quadrado da grade vale 10 cm.</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "As linhas saem de N e entram em S",
  },
  {
    kicker: '14.1', title: "A força magnética", sub: "F = qv × B",
    body: `
      <p class="lede">Um campo magnético só empurra uma carga <b>em movimento</b>, e de lado: em ângulo reto com <b>v</b> e <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>Regra da mão direita:</b> polegar ao longo de <b>v</b>, indicador ao longo de <b>B</b>; o dedo médio dá <b>F</b> sobre uma carga +, invertido para uma carga −. Movendo-se ao longo de <b>B</b>, não há força.</p>
      <p><b>F</b> ⊥ <b>v</b> sempre, então <b>B</b> <b>não realiza trabalho</b>: ele desvia a carga, mas nunca a acelera. Com <b>E</b> também presente, <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b> (a força de Lorentz).</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "θ entre v e B (°)", ylabel: "F (10⁻¹⁴ N)", cursor: 'rhr', label: "Força em função do ângulo", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">Clique para decompor <b>v</b> ao longo de <b>B</b> e perpendicular a ele. <i>v</i> = ${sci(M.RHR.v, 1)} m/s, <i>B</i> = ${f(M.RHR.B)} T; <b>F</b> mede 1.5 quadrado para ${sci(M.RHR.Fmax, 1)} N.</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "Um próton e um elétron, com a mesma velocidade",
  },
  {
    kicker: '14.2', title: "Em órbita circular num campo", sub: "r = mv/qB",
    body: `
      <p class="lede">Em um <b>B</b> uniforme, a força permanece em ângulo reto com a velocidade. Ela é uma força centrípeta: a carga descreve um círculo com velocidade constante.</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>Dois prótons partem do repouso e passam por 50 V e 200 V (50 eV e 200 eV, com ${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)}). Quatro vezes a energia, o dobro da velocidade, o dobro do raio: ${f(M.CYC.r[0] * 100)} e ${f(M.CYC.r[1] * 100)} cm.</p>
      <p>Mesmo assim, ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)} para ambos, então eles se encontram no ponto de partida a cada volta. Um <b>cíclotron</b> usa isso, dando-lhes um impulso ao cruzar uma abertura a ${f(M.CYC.f / 1e6)} MHz.</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v (10⁵ m/s)", ylabel: "r (cm)", label: "Raio em função da rapidez", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">Clique para ver as forças e os raios. <i>B</i> = ${f(M.CYC.B)} T, para baixo. Um quadrado da grade vale 1 cm; o tempo passa ${slow(M.CYC.show / M.CYC.T)}× mais devagar.</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "O dobro da velocidade, o dobro do raio, mesmo período",
  },
  {
    kicker: '14.3', title: "E e B cruzados", sub: "o seletor de velocidade",
    body: `
      <p class="lede"><b>E</b> entre as placas empurra um próton para a placa − com <i>qE</i>. <b>B</b> entrando na página o empurra de volta com <i>qvB</i>. Elas se cancelam em uma única velocidade:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>Aqui <i>E</i> = ${f(M.SEL.E, 0)} V/m e <i>B</i> = ${f(M.SEL.B, 3)} T, então ${sci(M.SEL.v0, 1)} m/s segue em linha reta. Mais devagar, <i>qE</i> vence e ele se curva para baixo; mais rápido, <i>qvB</i> vence e ele se curva para cima.</p>
      <p>O <b>efeito Hall</b> é o mesmo equilíbrio em um fio: a carga se acumula em uma borda até que <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i>, deixando ${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)}.</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v (10⁵ m/s)", ylabel: "qvB − qE, para cima (10⁻¹⁶ N)", label: "Força resultante em função da rapidez",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">Clique para ver <i>q</i><b>E</b> e <i>q</i><b>v</b> × <b>B</b> em cada próton. Um quadrado da grade vale 1 cm.</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "Só v = E/B passa em linha reta",
  },
  {
    kicker: '14.4', title: "Força sobre uma corrente", sub: "e o torque sobre uma espira",
    body: `
      <p class="lede">Uma corrente são muitas cargas em movimento. Com <i>I</i> = <i>nqAv</i><sub>d</sub>, a força sobre a carga <i>nqAL</i> em um fio passa a ser</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>Em uma espira em um campo uniforme, as forças laterais somam zero, mas os dois lados verticais empurram em sentidos opostos ao longo de linhas diferentes. Eles a fazem girar:</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>Assim como <i>U</i> = −<b>p</b> · <b>E</b> para um dipolo elétrico, <i>U</i> = −<b>μ</b> · <b>B</b>: mínima ao longo de <b>B</b> (estável), máxima contra ele (instável). Aqui μ = ${f(M.LOOP.mu, 2)} A·m².</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "θ entre μ e B (°)", ylabel: "τ (N·m), U (J)", cursor: 'loop', label: "Torque e energia em função do ângulo",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">A espira gira lentamente por todos os ângulos. Clique nela para ver a força em cada lado (4 quadrados por N).</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm, ${f(M.LOOP.I, 1)} A, B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "Lei de Ampère", sub: "B ao redor de um fio longo",
    body: `
      <p class="lede">Ao redor de um fio longo, as linhas são círculos: polegar ao longo de <i>I</i>, os dedos se curvam com <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>Em um círculo, <b>B</b> ∥ d<b>s</b> e <i>B</i> é constante: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>, logo ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}. Dentro de um fio grosso, ${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}.</p>
      <p>Através do retângulo, some as faixas: ${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)}, ou</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B (μT)", cursor: 'ampere', label: "Campo em função da distância a um fio grosso", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">Clique no fio para ver d<b>s</b> e no retângulo para ver suas faixas. <b>B</b>: 0.8 quadrado por 100 μT.</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `${f(M.AMP.I, 0)} A para cima em um fio longo`,
  },
  {
    kicker: '14.6', title: "Biot–Savart", sub: "somando cada pedacinho",
    body: `
      <p class="lede">Sem simetria, some o campo de cada pedaço d<b>l</b> do fio, assim como a lei de Coulomb soma pedaços de carga. <b>r̂</b> aponta de d<b>l</b> para P:</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>No eixo de uma espira, todo d<b>l</b> ⊥ <b>r</b>. As partes laterais de d<b>B</b> se cancelam ao redor da espira; as partes ao longo do eixo (${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)}) se somam:</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>No centro, ${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}. Muito longe, ${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}: o ${tex.inline(String.raw`\frac{1}{z^3}`)} de um dipolo.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "z ao longo do eixo (cm)", ylabel: "B (μT)", cursor: 'ring', label: "Campo ao longo do eixo de uma espira",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">Clique na espira para ver ${M.RING.pieces} pedaços d<b>l</b> e seus d<b>B</b> (desenhados 5× maiores). <b>B</b>: 1 quadrado por 20 μT.</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm, I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "Fios paralelos", sub: "correntes de mesmo sentido se atraem",
    body: `
      <p class="lede">Cada fio está no campo do outro, então cada um sente <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>.</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>Com ${f(M.WIRES.I, 0)} A em cada um, a ${f(M.WIRES.d * 100, 0)} cm de distância, isso dá ${f(M.WIRES.FL * 1000)} mN por metro. Correntes no <b>mesmo</b> sentido se atraem; em sentidos <b>opostos</b> se repelem, o contrário das cargas.</p>
      <p>As linhas de campo mostram isso. Correntes iguais se cancelam entre os fios (<i>B</i> = 0 no ponto médio) e as linhas externas envolvem os dois. Correntes opostas concentram o campo entre elas.</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d (cm)", ylabel: "F/L (mN/m)", label: "Força por comprimento em função da distância",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">Clique em um par para ver o campo que cada fio sente do outro. Forças: 2 quadrados por mN/m.</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "No mesmo sentido, depois em sentidos opostos",
  },
  {
    kicker: '14.8', title: "Solenoides", sub: "e toroides: um campo uniforme",
    body: `
      <p class="lede">Empilhe muitas espiras: seus campos se somam no interior e quase se cancelam no exterior. Isso é um <b>solenoide</b>.</p>
      <p>Tome um retângulo metade dentro. Só o lado de dentro conta (<b>B</b> ⊥ d<b>s</b> nas extremidades, <i>B</i> ≈ 0 fora), então <i>BL</i> = μ<sub>0</sub><i>NI</i>. Com ${tex.inline(String.raw`n = \frac{N}{L}`)} espiras por metro:</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>Aqui μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT; a soma de Biot–Savart dá ${uT(SOLC)} μT, pois esta bobina tem apenas ${f(M.SOL.L / M.SOL.R, 1)} raios de comprimento. Dobrado em anel, ele é um <b>toroide</b>: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i> no interior, e 0 no buraco e no exterior.</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "x ao longo do eixo (cm)", ylabel: "B (μT)", label: "Campo ao longo do eixo do solenoide", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">Clique no solenoide para ver seu retângulo amperiano e no toroide para ver o interior. <b>B</b>: 1 quadrado por 100 μT.</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} espiras e ${M.TOR.N} espiras, ${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `O ímã fica transparente para mostrar as linhas internas, e uma caixa fechada é colocada ao redor do polo N. As linhas saem pelas faces externas da caixa, e as mesmas linhas voltam a entrar pela face que corta o ímã. Saída e entrada se cancelam: não existe um polo isolado.`,
    facts: () => [["fluxo saindo", `${sci(MAGFLUX.out)} Wb`], ["fluxo entrando", `${sci(MAGFLUX.in)} Wb`], ["total ∮B·dA", `${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}% do fluxo para fora: 0`], ["B no centro", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> se divide em uma parte ao longo de <b>B</b> e uma parte perpendicular a ele (cinza). Só a parte perpendicular sofre força: <i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sen θ. <b>F</b> é ⊥ a <b>v</b> e a <b>B</b>. O elétron, de carga negativa, é empurrado no sentido oposto.`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["v ao longo de B", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["v perpendicular a B", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["trabalho realizado por F", '0']]; } },
  cyclo: { text: `A força (vermelha) aponta para o centro de cada círculo, ⊥ a <b>v</b>, então a velocidade em módulo nunca muda. O próton mais rápido precisa de um círculo maior, mas leva o mesmo tempo para percorrê-lo.`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["t nesta volta", `${f(t * 1e6, 3)} μs de ${f(M.CYC.T * 1e6, 3)} μs`], ["F no próton de 50 V", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["F no próton de 200 V", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `Em cada próton entre as placas: <i>q</i><b>E</b> para baixo, igual para todos, e <i>q</i><b>v</b> × <b>B</b> para cima, crescendo com a velocidade. A soma delas (vermelha) é zero apenas para ${tex.inline(String.raw`v = \frac{E}{B}`)}. Só <b>E</b> realiza trabalho, então o próton lento acelera ao cair em direção à placa −.`,
    facts: () => [["qE (nos três)", `${sci(M.QE * M.SEL.E)} N`], ["qvB em 0.8 E/B", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["qvB em E/B", `${sci(M.QE * M.SEL.E)} N`], ["qvB em 1.25 E/B", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `<b>F</b> = <i>I</i> <b>L</b> × <b>B</b> em cada lado. <b>F</b><sub>1</sub> e <b>F</b><sub>3</sub>, nos lados verticais, valem sempre <i>IbB</i>, mas atuam em retas diferentes, então giram a espira. <b>F</b><sub>2</sub> e <b>F</b><sub>4</sub>, em cima e embaixo, são iguais e opostas na mesma reta: apenas esticam ou comprimem a espira. Um fio curvo não é diferente: um semicírculo de raio <i>R</i> sofre ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i>, o mesmo que sua corda reta.`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁, F₃ (lados verticais)", `${f(M.len(S[0].F), 3)} N cada`], ["F₂, F₄ (lados superior e inferior)", `${f(M.len(S[1].F), 3)} N cada`], ['ΣF', "0 N"], ["τ = μB sen θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `A circunferência amperiana é dividida em pedaços d<b>s</b>. Em cada pedaço, <b>B</b> tem o mesmo sentido de d<b>s</b> e o mesmo módulo, então ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} é simplesmente <i>B</i> × 2π<i>r</i>. À medida que o círculo cresce, <i>B</i> diminui na mesma proporção: o total continua μ<sub>0</sub><i>I</i>.`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `O retângulo é dividido em ${M.FLUX.strips} faixas de largura d<i>r</i>. <i>B</i> é quase constante em cada faixa, então o fluxo de cada uma é <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i>. As faixas mais próximas contribuem mais. Somá-las é a integral.`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`faixa ${i + 1} (r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `Doze pedaços d<b>l</b> da espira, cada um com seu d<b>B</b> em P (cinza). Cada d<b>B</b> é ⊥ a d<b>l</b> e a <b>r</b>, então juntos formam um cone. Ao longo da espira, as componentes laterais se cancelam aos pares, e as componentes ao longo do eixo se somam em <b>B</b>.`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["cada |dB|", `${f(one * 1e6, 2)} μT`], ["cada um ao longo do eixo", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`soma de ${p.length}`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `No fio 2, o campo <b>B</b><sub>1</sub> do fio 1 é ⊥ ao fio. <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> aponta para o fio 1. O mesmo vale no sentido contrário: um par de forças iguais e opostas.`,
    facts: () => [["B₁ no fio 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L em cada fio", `${f(M.WIRES.FL * 1000)} mN/m`], ["B no ponto médio", '0'], ['direction', "um em direção ao outro"]] },
  opposite: { text: `Inverta <i>I</i><sub>2</sub> e <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> também se inverte: os fios se repelem. Entre eles, os dois campos agora se somam.`,
    facts: () => [["B₁ no fio 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L em cada fio", `${f(M.WIRES.FL * 1000)} mN/m`], ["B no ponto médio", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `As espiras ficam esmaecidas para mostrar o campo no interior: quase uniforme, quase paralelo. O retângulo amperiano tracejado envolve ${M.rectTurns()} espiras. Só o lado ao longo do eixo contribui para ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)}.`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["espiras concatenadas N", `${N}`], ["lado interno, L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds, somado a partir do modelo", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `As espiras ficam esmaecidas. O círculo tracejado se expande, do furo, passando pelo núcleo, até o exterior. Suas setas de <b>B</b> aparecem apenas enquanto ele está dentro do enrolamento, onde envolve todas as ${M.TOR.N} espiras uma vez.`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["corrente concatenada", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["a partir do modelo", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};
