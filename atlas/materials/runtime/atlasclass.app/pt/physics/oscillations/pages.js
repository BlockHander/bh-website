// Chapter 6, page by page (after the AP Physics 1 organizer, Unit 7). Text and charts on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, PAPER, TQ_ARC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = r => (r / M.DEG).toFixed(0);

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export const LIVE = {};          // key → (t) → path d, for a series that is redrawn every frame
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const toD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  for (const s of series) if (s.live) { LIVE[s.live] = t => toD(s.fn(t)); s.pts = s.fn(0); }
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.live ? ` data-live="${s.live}"` : ''} d="${toD(s.pts)}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const T2 = 2 * M.T0;

const at = (k, dx = 0, dy = 0.35) => [STATIONS[k] + dx, dy, 0];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Oscilações", sub: "vai e volta, e volta de novo",
    body: `
      <p class="lede">Uma <b>oscilação</b> é um movimento de vai e vem em torno de uma posição de <b>equilíbrio</b>. É um <b>movimento harmônico simples</b> (MHS) quando uma <b>força restauradora</b> o puxa de volta ao equilíbrio em proporção ao seu deslocamento. Então o período nunca muda.</p>
      <table class="data">
        <tr><td>amplitude <i>A</i>: maior distância ao equilíbrio</td><td>${f(M.A)} m</td></tr>
        <tr><td>período <i>T</i>: tempo de um ciclo completo</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>frequência ${tex.inline(String.raw`f = \frac{1}{T}`)}: ciclos por segundo</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "posição x", cursors: ['x0'], label: "Posição em função do tempo: um cosseno", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">Os contornos são imagens estroboscópicas em intervalos de tempo iguais: ficam agrupados nas extremidades, onde o bloco é lento. Clique no bloco para ver v e a.</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Um bloco preso a uma mola, piso sem atrito",
  },
  {
    kicker: '6.1', title: "Lei de Hooke", sub: "a força restauradora",
    body: `
      <p class="lede">Estique ou comprima uma mola e ela reage, em proporção ao quanto sua extremidade se deslocou:</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m é a <b>constante elástica</b>, a rigidez da mola. O sinal de menos: a força sempre aponta no sentido <b>oposto</b> ao do deslocamento. O peso e a normal se cancelam, então <i>F</i><sub>s</sub> é a força resultante e ${tex.inline(String.raw`a = -\frac{k}{m}x`)} (vermelho).</p>
      <table class="data">
        <tr><th>onde</th><th>força, acel.</th><th>velocidade</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N, ${f(M.AMAX, 1)} m/s²: máx.</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s: máx.</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "deslocamento x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "Força elástica em função do deslocamento: uma reta de inclinação −k", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "inclinação −k"] }] })}</div>
      <p class="hintline">Clique no bloco para ver seu diagrama de corpo livre.</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "A força aponta sempre para x = 0",
  },
  {
    kicker: '6.2', title: "x, v e a", sub: "um cosseno e suas inclinações",
    body: `
      <p class="lede">Uma tira de papel desliza por baixo do bloco, e assim o bloco desenha a própria posição em função do tempo: um cosseno.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>±<i>A</i> nas extremidades</td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td>máx. ${f(M.VMAX)} m/s em <i>x</i> = 0</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>máx. ${f(M.AMAX)} m/s² em ±<i>A</i></td></tr>
      </table>
      <p>Cada gráfico é a inclinação do anterior: cos → −sen → −cos. E <i>a</i> é <i>x</i> invertido e multiplicado por uma constante.</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "Posição: cosseno", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "Velocidade: seno negativo", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "Aceleração: cosseno negativo", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">Clique no traço para ver sua inclinação na ponta da caneta: a velocidade.</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "O bloco desenha x em função de t",
  },
  {
    kicker: '6.3', title: "Energia", sub: "trocada, nunca perdida",
    body: `
      <p class="lede">Sem atrito, o total permanece constante. Ele apenas passa entre o movimento do bloco e a mola:</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>Em ±<i>A</i>, ela está toda na mola, ${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}. Em <i>x</i> = 0, ela é toda cinética, então ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)} e ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}. As parcelas são iguais em ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)}, e não na metade.</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "posição x (m)", ylabel: "energia (J)", cursors: ['U', 'K'], label: "Energia cinética e energia elástica em função da posição", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>A energia da mola é o trabalho realizado para esticá-la: o triângulo sob <i>F</i> = <i>kx</i>, ${tex.inline(String.raw`\tfrac12(kx)x`)}.</p>
      <p class="hintline">Clique para tirar a parte cinética da pilha.</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Energia cinética e energia da mola",
  },
  {
    kicker: '6.4', title: "Uma mola pendurada", sub: "a gravidade muda o centro, não o ritmo",
    body: `
      <p class="lede">Pendure o mesmo bloco na mesma mola. Ele desce até que a mola sustente seu peso, <i>kd</i> = <i>mg</i>:</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>Essa é a nova posição de equilíbrio. Meça <i>y</i> a partir dela e a gravidade desaparece: <i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>. É a lei de Hooke de novo, então ele oscila com o mesmo período que no chão, ${f(M.T0, 3)} s.</p>
      <table class="data">
        <tr><th>onde</th><th>mola</th><th>peso</th><th>resultante (vermelho)</th></tr>
        <tr><td>topo</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>equilíbrio</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>base</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">Clique no bloco para ver seu diagrama de corpo livre.</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "O bloco em uma mola vertical",
  },
  {
    kicker: '6.5', title: "O pêndulo", sub: "MHS, se a oscilação for pequena",
    body: `
      <p class="lede">O fio puxa ao longo de si mesmo, então só a gravidade puxa o pêndulo de volta ao longo do arco:</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>Não é bem proporcional a θ. Mas abaixo de cerca de 10°, sen θ ≈ θ (em radianos), então <i>F</i> ≈ −<i>mg</i>θ e o movimento é um MHS com</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>Em ±${deg(M.PEND.th0)}°, o período verdadeiro é apenas ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}% maior. Na parte mais baixa não há força restauradora e o pêndulo está mais rápido: ${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} resulta em ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "ângulo θ (°)", ylabel: "força restauradora", cursors: ['th'], label: "mg sen theta contra mg theta", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sen θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">Setas: ${(P_SCALE * 100).toFixed(0)} cm por newton. Clique no pêndulo para decompor seu peso.</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `Um pêndulo de ${M.PEND.L.toFixed(1)} m, ±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "Dobre o período", sub: "atenção à raiz quadrada",
    body: `
      <p class="lede">O período varia com a <i>raiz quadrada</i> de <i>m</i>, ${tex.inline(String.raw`\frac{1}{k}`)} ou <i>L</i>. Para dobrá-lo, quadruplique essas grandezas.</p>
      <table class="data cols">
        <tr><th>massa em uma mola</th><th>pêndulo</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4m`)} ou ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>Com números.</b> 8 kg em 2 N/m: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}. Para 8π s, ${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} dá <i>m</i> = 32 kg: quatro vezes.</p>
      <p><b>Com proporções.</b> ${tex.inline(String.raw`T \propto \sqrt{m}`)}, então ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}: a raiz quadrada de quanto é 2? Quatro. Com <i>k</i> abaixo da fração, ${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} dá ¼. Escale apenas o que você muda; 2π e ½ acompanham.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "massa na mola de 16 N/m (kg)", ylabel: "período (s)", label: "Período em função da massa: uma raiz quadrada", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m: 1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m: 3.14 s", -64, 16]] })}</div>
      <p class="hintline">Clique em qualquer par para contar seus ciclos.</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "massa 4×, comprimento 4×: período 2×",
  },
  {
    kicker: '6.7', title: "O que ele ignora", sub: "a amplitude e a massa do pêndulo",
    body: `
      <p class="lede">A amplitude <b>não</b> altera o período. Ela não aparece em nenhuma das fórmulas.</p>
      <p>O bloco mais distante começa duas vezes mais longe. O dobro da força, o dobro da aceleração, o dobro da distância no mesmo tempo: os dois permanecem em sincronia.</p>
      <p>A <b>massa</b> de um pêndulo também não altera: <i>ma</i> = −<i>mg</i> sen θ, e o <i>m</i> se cancela, como na queda livre. O pêndulo de ${f(M.IGNORE.m2, 0)} kg marca o tempo junto com o de ${f(M.IGNORE.m1, 0)} kg.</p>
      <table class="data">
        <tr><th>mudança</th><th>período</th></tr>
        <tr><td>massa em uma mola <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>constante elástica <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>comprimento do pêndulo <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>massa do pêndulo</td><td>sem alteração</td></tr>
        <tr><td>amplitude (pequena, no caso do pêndulo)</td><td>sem alteração</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "Duas amplitudes, duas massas, um período para cada",
  },

  {
    kicker: "6.8 · AP Physics C", title: "A equação do MHS", sub: "por que a resposta é um cosseno",
    body: `
      <p class="lede">Coloque a lei de Hooke em ${tex.inline(String.raw`\sum F = ma`)} e você obtém uma equação para <i>x</i>(<i>t</i>):</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p>Experimente <i>x</i> = <i>A</i> cos(ω<i>t</i> + φ): derivada duas vezes, resulta −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i>. Isso vale para quaisquer <i>A</i> e φ se ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)}. <i>A</i> e φ vêm das condições iniciais, <i>x</i><sub>0</sub> = <i>A</i> cos φ e <i>v</i><sub>0</sub> = −<i>A</i>ω sen φ:</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>início</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "solte"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "Posição em função do tempo para os dois inícios: mesmo período, amplitude e fase diferentes", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">Tracejado: solto. Contínuo: empurrado. Clique em qualquer bloco.</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "Uma equação, duas partidas",
  },
  {
    kicker: "6.9 · AP Physics C", title: "Pêndulos físicos", sub: "um corpo rígido em um pivô",
    body: `
      <p class="lede">O peso de um corpo rígido age no seu centro de massa, a uma distância <i>d</i> abaixo do pivô, e o faz girar de volta:</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ dá ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}: MHS, com ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)} e</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> é em relação ao pivô: <i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>² (eixos paralelos).</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>pêndulo, fio <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>haste <i>L</i>, pela extremidade</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>aro em um prego</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["há 5 s", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "Ângulo em função do tempo para a haste e um pêndulo simples do mesmo comprimento: a haste tem o menor período", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">Contínuo: a haste. Tracejado: o fio. Clique na haste.</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "Um fio, uma haste e um aro, cada um em um pivô",
  },
  {
    kicker: "6.10 · AP Physics C", title: "O pêndulo de torção", sub: "uma torção, e uma torção de volta",
    body: `
      <p class="lede">Pendure um disco em um fio e gire-o. O fio reage com um torque proporcional ao ângulo, a lei de Hooke para rotações:</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p>já que <i>I</i>α = −κθ é a equação da mola com <i>m</i> → <i>I</i> e <i>k</i> → κ, a <b>constante de torção</b> do fio, ${M.TORS.kappa} N·m/rad. O disco de ${f(M.TORS.M, 1)} kg e raio ${f(M.TORS.R)} m tem ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)}, então <i>T</i> = ${f(M.TORS.T, 2)} s.</p>
      <p>Desta vez não há aproximação para ângulos pequenos: o torque continua proporcional a θ por mais que o fio seja torcido (dentro do seu limite). Em ${(M.TORS.th0 / M.DEG).toFixed(0)}° ou em 5°, o período é o mesmo.</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "torção θ", ylabel: 'τ', cursors: ['tq'], label: "Torque em função do ângulo de torção: uma reta de inclinação menos kappa", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "inclinação −κ"] }] })}</div>
      <p class="hintline">Clique no disco para ver o torque do fio sobre ele.</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "Um disco girando preso a um fio",
  },
  {
    kicker: '6.11', title: "Osciladores do dia a dia", sub: "um carro, um balanço",
    body: `
      <p class="lede">Qualquer sistema com uma força restauradora que cresce com o deslocamento oscila.</p>
      <p><b>Um carro sobre suas molas.</b> ${M.CAR.m} kg sobre quatro molas, ${(M.CAR.k / 1000).toFixed(0)} kN/m no total. Ele afunda ${f(100 * M.CAR.d, 1)} cm sob o próprio peso; empurre-o para baixo e ele balança com ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)}. (Amortecedores reais eliminam isso em um ciclo ou dois; aqui eles estão desligados.)</p>
      <p><b>Um balanço.</b> Uma criança em um balanço de ${f(M.SWING.L, 1)} m é um pêndulo: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}, com empurrões pequenos ou grandes, criança leve ou pesada. Por isso você empurra no ritmo certo.</p>
      <table class="data cols">
        <tr><th>massa em uma mola</th><th>pêndulo</th></tr>
        <tr><td>restauradora ${tex.inline(String.raw`-kx`)}</td><td>restauradora ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>sempre MHS</td><td>MHS para θ pequeno</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "Um carro balançando, uma criança se balançando",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "em uma extremidade: parado, força e aceleração máximas" : Math.abs(s.x) < 0.03 * M.A ? "no equilíbrio: mais rápido, sem força" : s.x * s.v < 0 ? "indo para dentro: acelerando" : "indo para fora: desacelerando"; };
export const PLATES = {
  spring: { text: `Velocidade (preta) e aceleração (vermelha) sobre a força restauradora. A aceleração sempre aponta para o meio, como a força. A velocidade aponta para onde o bloco está indo. Quando o bloco se aproxima do meio, elas concordam e ele acelera; quando se afasta, elas discordam e ele desacelera.`,
    facts: s => { const r = M.spring(s.t); return [["posição x", `${f(r.x)} m`], ["velocidade v", `${f(r.v)} m/s`], ["aceleração a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `O bloco encolhe até virar um ponto: seu diagrama de corpo livre. O peso e a força normal se cancelam. A força da mola é a única que sobra, então é a força resultante e sempre aponta de volta para x = 0.`,
    facts: s => { const r = M.spring(s.t); return [["deslocamento x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["peso, normal", `${f(M.WEIGHT)} N cada, se cancelando`]]; } },
  trace: { text: `A linha vermelha é a tangente ao traço na posição da caneta. O papel se move ${PAPER} m a cada segundo, então o deslocamento lateral da caneta por segundo, a inclinação, é a velocidade do bloco. Ela é máxima quando a caneta passa pelo meio e nula nas extremidades.`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["inclinação = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(s.t % M.T0)} s de ${f(M.T0, 3)} s`]]; } },
  energy: { text: `A pilha se divide em suas duas partes. Suas alturas mudam a cada instante, mas juntas sempre chegam à linha tracejada: ½kA².`,
    facts: s => { const r = M.spring(s.t); return [["cinética ½mv²", `${f(r.KE)} J`], ["mola ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `O diagrama de corpo livre. A mola sempre puxa para cima (aqui ela está sempre esticada); o peso puxa para baixo. A diferença entre eles, a força resultante em vermelho, é −ky: zero no equilíbrio e máxima no topo e na base.`,
    facts: s => { const r = M.hang(s.t); return [["y a partir do equilíbrio", `${f(r.y)} m`], ["mola k(d − y)", `${f(r.Fs)} N para cima`], ["peso mg", `${f(M.WEIGHT)} N para baixo`], ["resultante = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `O peso é substituído por suas duas componentes (cinza): ao longo do fio e ao longo do arco. Ao longo do fio, mg cos θ é superada pela tração, que também curva a trajetória em um círculo. Ao longo do arco, mg sin θ é a força restauradora: ela aponta de volta para a parte mais baixa.`,
    facts: s => { const p = M.pendulum(s.t); return [["ângulo θ", `${f(p.th / M.DEG, 1)}°`], ["mg sen θ (restauradora)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["tração T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `O bloco de 4.0 kg tem quatro vezes a massa na mesma mola de 16 N/m. A cada ciclo que ele completa, o bloco de 1.0 kg completa dois.`,
    facts: s => [["1.0 kg: T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg: T", `${f(M.periodSpring(4, M.K), 3)} s`], ["ciclos até agora", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `O pêndulo longo tem quatro vezes o comprimento do curto. Ele oscila uma vez para cada duas oscilações do curto.`,
    facts: s => [[`${f(M.DOUBLE.L)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["oscilações até agora", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `Mesmo bloco, mesma mola, um deles puxado duas vezes mais longe. A cada instante, o mais afastado tem o dobro do deslocamento, o dobro da força e o dobro da velocidade, então eles chegam juntos às extremidades e ao meio.`,
    facts: s => [["pequena: x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["grande: x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "2, sempre"], ["ambos: T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `Quatro vezes a massa significa quatro vezes a força restauradora e quatro vezes a inércia. Elas se cancelam, e os pêndulos oscilam juntos.`,
    facts: s => [["1 kg: mg sen θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg: mg sen θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["ambos: T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `Cada bloco é a sombra de um ponto vermelho girando em um círculo de raio A com ω = √(k/m). Os dois pontos giram com a mesma taxa; eles começam em ângulos φ diferentes, em círculos de tamanhos diferentes. O ponto do bloco empurrado começa 53° adiante, então seu bloco já está indo em direção ao meio.`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "solte", `x ${f(r.x)} m, A ${f(st.A)} m, φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω, ambos", `${f(M.W, 1)} rad/s`], ["T, ambos", `${f(M.T0, 3)} s`]]) },
  string: { text: `Um pêndulo simples é um pêndulo físico com toda a massa em um ponto: I = mL² e d = L, então 2π√(I/mgd) = 2π√(L/g).`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `O peso age no centro de massa, a d = L/2 abaixo do pivô. Sua componente perpendicular à haste (vermelha) tem braço de alavanca d, então τ = −mgd sin θ. A marca vermelha em 2L/3 é o centro de oscilação: uma esfera presa a um fio desse comprimento oscila em sincronia com a haste.`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sen θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `Toda a massa de um aro está a R do centro, então I_cm = mR². O prego também está a R do centro, então o teorema dos eixos paralelos soma outro mR²: I = 2mR². Com d = R, T = 2π√(2R/g), um pêndulo simples com comprimento igual à largura do aro.`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `A seta vermelha é o torque do fio sobre o disco: sempre de volta para θ = 0, e maior quanto mais o fio é torcido (${TQ_ARC} rad de arco por N·m). Em θ = 0 ele é nulo, e o disco gira mais rápido.`,
    facts: s => { const r = M.torsion(s.t); return [["torção θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["velocidade angular", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `O corpo sobe e desce nas quatro molas como uma única massa em uma única mola com a rigidez combinada delas. Sua aceleração (vermelha) aponta de volta para a altura de repouso, e é máxima no topo e na base de cada oscilação.`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["altura a partir do repouso", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `Um balanço é um pêndulo cujo comprimento vai do galho ao centro de massa da criança. Seu período depende apenas desse comprimento e de g.`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["força restauradora", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};
