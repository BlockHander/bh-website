// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `um quadrado da grade = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 15", title: "Indução", sub: "fluxo variável gera uma fem",
    body: `
      <p class="lede">Correntes produzem campos magnéticos. Faraday descobriu o inverso: um fluxo magnético <b>variável</b> através de uma espira gera uma corrente ao redor dela.</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>O fluxo é o campo somado sobre uma superfície apoiada na espira, em webers (T·m²); <i>N</i> espiras dão ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)}. A fem é ${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)} de um <b>campo elétrico induzido</b> que não tem início nem fim: ele não é conservativo. Aqui um ímã se aproxima de uma espira e se afasta; ε é a inclinação negativa de Φ.</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Fluxo através da espira e fem em função do tempo",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">Clique na espira para ver B·dA pedaço por pedaço. 1 m = 10 quadrados; ${sq("5 mA")}.</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Um ímã entrando e saindo de uma espira",
  },
  {
    kicker: '15.1', title: "Lei de Lenz", sub: "a corrente se opõe à variação",
    body: `
      <p class="lede">O sinal de menos: a corrente induzida cria um campo <i>B</i><sub>ind</sub> que <b>se opõe à variação</b> do fluxo, não ao fluxo em si.</p>
      <table class="data"><tr><th>caso</th><th>B na espira</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>fluxo aumentando: <i>B</i><sub>ind</sub> aponta contra <i>B</i>;</li>
        <li>fluxo diminuindo: <i>B</i><sub>ind</sub> aponta no mesmo sentido de <i>B</i>;</li>
        <li>a regra da mão direita converte <i>B</i><sub>ind</sub> em <i>I</i>.</li>
      </ul>
      <p>É a conservação de energia: a espira repele um polo que se aproxima e puxa de volta um que se afasta, então produzir a corrente exige trabalho. Em metal maciço, a mesma frenagem produz <b>correntes de Foucault</b>, que o aquecem. Vetor área para a esquerda: Φ > 0 quando <i>B</i> aponta para a esquerda.</p>
      <p class="hintline">Clique em uma espira para ver seu próprio campo, tracejado. <i>I</i> e as setas tracejadas mostram só o sentido; ${sq("10 mT")}.</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "N ou S, aproximando ou afastando",
  },
  {
    kicker: '15.2', title: "Indução mútua", sub: "uma corrente, a fem de outra",
    body: `
      <p class="lede">Uma corrente variável na bobina 1 muda seu campo através da bobina 2. Esse fluxo é proporcional a <i>I</i><sub>1</sub>, então</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p>A <b>indutância mútua</b> <i>M</i> é geometria: ${f(M.COILS.M * 1e6, 0)} µH para estas bobinas de 100 espiras. Com um <b>núcleo de ferro</b>, o ferro conduz o fluxo pelos dois enrolamentos, μ<sub>r</sub> ≈ ${M.CORE.muR} vezes mais forte: <i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH. Quando <i>I</i>(<i>t</i>) aumenta, <i>B</i>(<i>t</i>) cresce para a esquerda e <i>B</i><sub>ind</sub> aponta para a direita.</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "Corrente na bobina 1 e fem na bobina 2 em função do tempo",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">Clique em qualquer uma. ${sq("4 A")} na bobina 1, 0.5 mA na bobina 2, 0.25 T no ferro.</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "Duas bobinas; um núcleo de ferro",
  },
  {
    kicker: '15.3', title: "Afastando-se de um fio", sub: "para um campo mais fraco",
    body: `
      <p class="lede">Uma espira de ${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm se afasta de um fio com corrente de ${M.WIRE.I} A a ${M.WIRE.v * 100} cm/s. ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)} varia, então some em faixas:</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>Abaixo do fio, <i>B</i> aponta para dentro da página e diminui, então a corrente circula no sentido horário, adicionando campo para dentro da página.</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Fluxo e fem em função do tempo",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">Clique na espira para ver suas faixas. ⊗ área ∝ <i>B</i>. ${sq("0.4 mA")}.</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Fio longo, espira se afastando",
  },
  {
    kicker: '15.4', title: "Fem de movimento", sub: "uma barra se movendo em um campo",
    body: `
      <p class="lede">Uma barra metálica se move com velocidade <i>v</i> em um campo <i>B</i>. Cada carga nela também se move e sente <i>F</i> = <i>qv</i>×<i>B</i> ao longo da barra.</p>
      <p>A carga livre desliza até que + se acumule em uma extremidade e − na outra. O campo <i>E</i> delas empurra de volta; a carga para de se mover quando</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>Nada fecha o circuito, então, depois que as cargas se separam, <b>não há corrente</b>. Pare a barra e elas se espalham de novo.</p>
      <p class="hintline">Clique na barra para ver as duas forças sobre uma carga. 1 m = 4 quadrados; ${sq("0.25 V/m")}.</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "Uma barra a 0.5 m/s em um campo de 0.4 T",
  },
  {
    kicker: '15.5', title: "Atravessando um campo", sub: "só as bordas contam",
    body: `
      <p class="lede">Uma espira de ${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm atravessa uma região de ${M.CROSS.W * 100} cm com ${M.CROSS.B} T a ${M.CROSS.v} m/s.</p>
      <table class="data">
        <tr><th>etapa</th><th>Φ</th><th>ε</th></tr>
        <tr><td>entrando</td><td>aumenta</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>toda dentro</td><td>constante ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>saindo</td><td>diminui</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>Em um campo uniforme, os dois lados verticais têm <i>BLv</i>, empurrando no mesmo sentido; ao redor da espira eles se cancelam. A corrente só circula enquanto um lado está dentro e o outro fora: ${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA através de ${M.CROSS.R} Ω.</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "Fluxo e fem em função do tempo",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">Clique na espira para ver o empurrão em cada lado. ${sq("0.2 A")}.</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "Entrando, atravessando, saindo",
  },
  {
    kicker: '15.6', title: "Uma barra sobre trilhos", sub: "fem de movimento com um circuito",
    body: `
      <p class="lede">Trilhos ligados por um resistor fecham o circuito. A barra recebe ${M.RAIL.v0} m/s e é solta.</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>A frenagem cresce com a velocidade, então a barra desacelera exponencialmente e desliza ${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm. A potência necessária, <i>Fv</i>, é exatamente <i>I</i><sup>2</sup><i>R</i>: toda a energia cinética de ${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ termina como calor.</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "Velocidade da barra e potência dissipada em função do tempo; a área sombreada é o calor",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "v₀/e em τ"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">Clique no circuito. ${sq("2 A")}, ou 0.25 N.</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "Freada pela própria corrente",
  },
  {
    kicker: '15.7', title: "Indutância", sub: "uma bobina se opõe à sua própria variação",
    body: `
      <p class="lede">A corrente de uma bobina gera fluxo através de suas próprias espiras. Se a corrente muda, o fluxo muda, induzindo uma <b>fem contrária</b> que se opõe à variação.</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "henries, H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.N} espiras em ${M.SOL.len * 100} cm, raio de ${M.SOL.r * 100} cm (μ<sub>0</sub><i>nI</i> fica ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} % acima do valor real para uma bobina tão curta). Aumentar de 0 → ${M.SOL.Imax} A em ${M.SOL.ramp} s dá ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV; com corrente constante, nenhuma. Indutores suavizam variações bruscas.</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "Corrente e fem induzida em função do tempo",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">25 de 400 espiras desenhadas. Clique para ver o fluxo de uma espira. ${sq("5 mT")}.</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "Um solenoide, corrente em rampa",
  },
  {
    kicker: '15.8', title: "Circuitos RL", sub: "crescimento e decaimento, τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V, ${M.RL.R} Ω, ${M.RL.L} H. Ao redor do circuito, ${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)}, então</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>No início, o indutor é uma <b>chave aberta</b>: <i>I</i> = 0, com todos os ${M.RL.E} V sobre ele. Depois, ele é <b>um fio comum</b>: ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}. Retire a bateria e ele mantém a corrente, <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup>, enquanto ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)} vira calor. τ = ${f(M.RL.tau, 1)} s.</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "Corrente e tensão no indutor em função do tempo, crescimento e depois decaimento",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">Preto: <i>I</i>, e <i>IR</i> na escala da direita. Clique no circuito para ver cada ΔV. ${sq("4 A")}.</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V, 4 Ω, 2 H",
  },
  {
    kicker: '15.9', title: "Oscilações LC", sub: "carga oscilando através de uma bobina",
    body: `      <p class="lede">Carregue um capacitor de ${f(M.LC.C * 1e6, 0)} µF com ${f(M.LC.Q * 1e6, 0)} µC e ligue-o a uma bobina de ${f(M.LC.L * 1e3, 0)} mH. A carga escoa pela bobina, ultrapassa o ponto de equilíbrio, carrega as placas no sentido oposto e volta.</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "regra das malhas"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>O período é ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)} (${f(M.LC.f, 0)} Hz); a figura roda ${Math.round(M.LC.slow / 10) * 10}× mais devagar. A corrente atinge o pico, ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA, quando <i>q</i> passa por 0, e é nula quando as placas estão cheias: uma defasagem de um quarto de período. A fem induzida da bobina é o que leva a corrente além de <i>q</i> = 0.</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "Carga na placa de cima e corrente em função do tempo",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>massa em uma mola</th><th>circuito LC</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">Clique nas placas ou na bobina para ver a energia de cada uma. ${sq("10 kV/m (E), 2 mT (B), 100 mA (I)")}.</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF, 40 mH, 100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `O polo ${c.pole} se aproxima, então mais do seu campo atravessa a espira. A espira responde com uma corrente cujo próprio campo (tracejado) aponta no sentido oposto ao atravessá-la, e sua face mais próxima também se torna um polo ${c.pole}: polos iguais, então o ímã é empurrado de volta.`
    : `O polo ${c.pole} se afasta, então menos do seu campo atravessa a espira. A corrente agora produz um campo (tracejado) no mesmo sentido através da espira, para compensar a perda; sua face mais próxima se torna um polo ${c.pole === 'N' ? 'S' : 'N'} e puxa o ímã de volta.`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["B no centro", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ (vetor área ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `Estenda uma superfície plana sobre a espira e divida-a em pequenos pedaços dA. Em cada um, B·dA é o campo que atravessa perpendicularmente vezes a área do pedaço (setas cinzas: a componente ao longo do eixo da espira). Some todos e você tem Φ. Perto do ímã as setas são longas; quando ele se afasta, elas encolhem até quase nada.`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["distância do ímã", `${f(r.d * 100, 1)} cm`], ["B no centro", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `As linhas de campo da bobina 1 (elas enfraquecem com a corrente) atravessam a bobina 2. O fluxo através de cada espira da bobina 2 é ${tex.inline(String.raw`\frac{MI_1}{N_2}`)}. Enquanto I₁ aumenta, a corrente da bobina 2 faz um campo contrário (tracejado); enquanto I₁ diminui, a favor.`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `Com o secundário levantado: o ferro guia o fluxo, então o mesmo Φ = BA passa por todas as espiras dos dois enrolamentos. A fem do secundário é N₂ vezes a de uma espira, e ${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)}, que é como um transformador altera a tensão.`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["sem ferro", `${f(r.Bair * 1e3, 3)} mT`], ["Φ por espira", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B muda ao longo da espira, mas não ao longo do fio; por isso, corte a espira em faixas paralelas ao fio, cada uma com largura b e altura dr (sombreada conforme seu campo). Cada uma contém B(r)·b dr de fluxo; a integral dá o logaritmo. De modo equivalente, o lado próximo corta o campo B_próx bv, o lado distante corta B_dist bv, e a diferença é ε.`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r (lado mais próximo)", `${f(r.r * 100, 1)} cm`], ["B próximo", `${f(r.Bnear * 1e6, 0)} µT`], ["B distante", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_próx − B_dist)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `Uma carga + na barra. A força magnética qv×B a empurra para cima na barra; o campo E das cargas já acumuladas nas extremidades a empurra para baixo com qE. Em equilíbrio, ela se move só junto com a barra. O trabalho por carga ao longo da barra é vB·L = ε.`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB (carga de um próton)", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `Em cada lado vertical que está no campo, v×B empurra a carga para cima ao longo do lado, com uma fem BLv. Quando só um lado está dentro, esse impulso gera a corrente ao redor da espira. Com os dois dentro, os impulsos se opõem frontalmente ao redor da espira e se cancelam: ε = 0, mesmo com a espira se movendo em um campo.`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["lado dianteiro", r.inLead ? "no campo" : 'outside'], ["lado traseiro", r.inTrail ? "no campo" : 'outside'], ["cada lado BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["ε ao longo do circuito", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `A área sombreada Lx é a espira atravessada pelo fluxo, que cresce conforme a barra se move. A corrente induzida sobe pela barra, e ILB sobre essa corrente aponta para trás (vermelho: a única força horizontal, a força resultante). A potência de frenagem Fv é o que aquece o resistor.`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["calor até agora", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `Dentro de uma bobina longa, B = μ₀nI é uniforme, então cada espira tem Φ = BA (a espira sombreada). Todas as N espiras juntas têm NΦ, e ${tex.inline(String.raw`\frac{N\Phi}{I}`)} é a indutância. Quando I muda, NΦ muda, e a fem induzida ${tex.inline(String.raw`-L\frac{dI}{dt}`)} aponta de modo a resistir a isso: + por onde a corrente entra enquanto ela aumenta.`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["Φ por espira = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `Percorra a malha com a corrente: para cima pela bateria (+ε, enquanto ligada), para baixo pelo resistor (−IR), para baixo pelo indutor (${tex.inline(String.raw`-L\frac{dI}{dt}`)}). A soma é sempre zero. Quando a corrente cresce, o indutor fica com o que o resistor não usa; quando decai, ele se torna a fonte.`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "crescendo, t" : "decaindo, t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε (bateria)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["taxa de calor I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `A energia está no campo entre as placas (sombreado: mais escuro com mais energia). ${tex.inline(String.raw`\Delta V = \frac{q}{C}`)}, e ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}. Conforme as placas se descarregam pela bobina, o sombreado esmaece; ele volta com as placas carregadas no sentido oposto, com E invertido.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t (real)", `${f(s.lc.t * 1e3, 2)} ms`], ["q (placa superior)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `A energia está no campo magnético da bobina (sombreado). ${tex.inline(String.raw`U_B = \tfrac12 LI^2`)} é máxima quando q passa por 0. A fem induzida da bobina é igual à ΔV do capacitor a cada instante, então ${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}: ela reduz a corrente enquanto as placas se carregam e a mantém enquanto se descarregam.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA (1600 espiras)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};
