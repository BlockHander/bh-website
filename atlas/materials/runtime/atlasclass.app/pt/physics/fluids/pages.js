// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">ponto ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Energia por volume em três pontos: as partes de pressão, cinética e potencial sempre somam o mesmo total">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">total ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P (claro) + ½ρv² (azul) + ρgy (cinza)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Fluidos", sub: 'density',
    body: `
      <p class="lede">Um <b>fluido</b> é tudo o que escoa: um líquido ou um gás. Suas moléculas não estão presas no lugar, então ele toma a forma do recipiente. Nós o descrevemos por sua <b>densidade</b>, massa por volume:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>Estes cinco cubos têm todos 10 cm de aresta, 1.0 L cada: o mesmo volume, massas muito diferentes, de ${f(M.MATERIALS[0].mass)} kg de cortiça a ${f(M.MATERIALS[4].mass)} kg de ferro. Em um gráfico de massa contra volume, cada material é uma reta cuja inclinação é a sua densidade.</p>
      <p>A densidade é do material, não do objeto: se você cortar um cubo ao meio, tanto <i>m</i> quanto <i>V</i> caem pela metade. Um <b>fluido ideal</b> é incompressível (sua densidade nunca muda) e escoa sem atrito. A água é quase um fluido ideal.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "volume (L)", ylabel: "massa (kg): inclinação = ρ", label: "Massa em função do volume para cinco materiais: retas cuja inclinação é a densidade", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "gelo, água"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">Clique nos cubos para cortar cada um em oito.</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "Cinco cubos de 1 litro",
  },
  {
    kicker: '8.1', title: "Pressão", sub: "força distribuída sobre uma área",
    body: `
      <p class="lede"><b>Pressão</b> é a força que empurra perpendicularmente uma superfície, por unidade de área:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>É uma grandeza escalar, medida em pascals: 1 Pa = 1 N/m². A mesma pessoa de ${M.PERSON.m} kg (${f(M.PERSON.W, 0)} N) pisa duas vezes na neve:</p>
      <table class="data">
        <tr><th></th><th>área</th><th>pressão</th></tr>
        <tr><td>sapatos</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>raquetes de neve</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>Oito vezes a área, um oitavo da pressão: por isso a neve aguenta. Um prego funciona ao contrário: empurre a cabeça de 1 cm² com ${M.NAIL.F} N e a ponta de 0.5 mm² pressiona a madeira com ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "área de contato (m²)", ylabel: "P = W/A (kPa)", label: "Pressão em função da área de contato para o mesmo peso: P diminui como 1/A", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">Setas: o empurrão sobre a neve, uma para cada 125 cm², ${f(SC.shoeP * 1e5, 1)} cm por kPa. Clique para levantar as pessoas.</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "Mesmo peso, mais área",
  },
  {
    kicker: '8.2', title: "Pressão e profundidade", sub: "o peso da água acima",
    body: `
      <p class="lede">Debaixo da água, a pressão vem do peso da água acima. Uma coluna de altura <i>h</i> e área <i>A</i> pesa ρ<i>Ah g</i>, então acrescenta ρ<i>gh</i> à pressão no topo:</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} é a atmosfera pressionando a superfície. <i>P</i> é a pressão <b>absoluta</b>; ρ<i>gh</i> sozinho é a pressão <b>manométrica</b>, a parte acima da atmosférica. A cada ${f(M.P0 / (M.RHO * M.G), 1)} m de água, soma-se cerca de mais uma atmosfera: a 10 m o mergulhador sente ${kPa(M.pAt(10), 0)}.</p>
      <p>Em uma dada profundidade, a pressão é a mesma em todas as direções, seja qual for a forma da água ao redor.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "profundidade h (m)", ylabel: "pressão (kPa)", cursors: ['depth', 'gauge'], label: "Pressão absoluta e manométrica em função da profundidade: retas paralelas", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "manométrica ρgh"] }] })}</div>
      <p class="hintline">Setas: ${f(SC.lakeP * 1e5, 1)} cm por kPa. Clique no mergulhador para ver a coluna de água acima.</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "Um mergulhador, de 1 m a 10 m de profundidade",
  },
  {
    kicker: '8.3', title: "Princípio de Pascal", sub: "um empurrão sentido em todos os pontos",
    body: `
      <p class="lede">Empurre um líquido confinado em um recipiente e o aumento de pressão chega a todas as partes dele e a todas as paredes, sem diminuir. Esse é o <b>princípio de Pascal</b>.</p>
      <p>Um empurrão de ${M.PASCAL.F1} N no pistão pequeno acrescenta ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)} em todo o líquido. Sob o pistão grande, com área ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} vezes maior, o mesmo Δ<i>P</i> dá ${f(M.PASCAL.F2, 0)} N, o bastante para sustentar ${f(M.PASCAL.load, 1)} kg:</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>Nada é de graça. A água não pode ser comprimida, então o volume empurrado para baixo à esquerda sobe à direita: <i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>. O pistão grande se move ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} vezes menos, então o trabalho realizado é igual ao trabalho obtido, <i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>área</th><th>força</th><th>desloca</th></tr>
        <tr><td>pistão pequeno</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>pistão grande</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">Cada seta pequena é o Δ<i>P</i> em um trecho de ${f(M.PASCAL.A1 * 1e4, 0)} cm²: uma sob o pistão pequeno, dezesseis sob o grande. Clique para ver o Δ<i>P</i> em todas as paredes.</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "Mesma ΔP, dezesseis vezes a área",
  },
  {
    kicker: '8.4', title: "Empuxo", sub: "Princípio de Arquimedes",
    body: `
      <p class="lede">A água empurra todas as faces de um objeto submerso, e empurra com mais força quanto mais fundo. Os empurrões laterais se cancelam; o empurrão para cima na base vence o empurrão para baixo no topo. A diferença é o <b>empuxo</b>.</p>
      <p>Para um cubo de lado <i>s</i>: (<i>P</i><sub>base</sub> − <i>P</i><sub>topo</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>, o peso da água que ele desloca:</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>Ele cresce à medida que o cubo entra e depois fica em ${f(M.BUOY.Fb, 0)} N, não importa a profundidade. O fio sustenta o resto, o <b>peso aparente</b> <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N em vez de ${f(M.BUOY.W, 0)} N.</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "profundidade da face inferior (m)", ylabel: "força (N)", cursors: ['fb', 'T'], label: "Empuxo e tração no fio em função da profundidade do cubo", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">Pressão manométrica, ${f(SC.buoyP * 1e5, 1)} cm por kPa; forças, ${f(SC.buoyF * 1000, 1)} mm por N. Clique para ver o empurrão total em cada face.</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `Um cubo de alumínio de ${f(M.BUOY.s * 100, 0)} cm preso a um fio`,
  },
  {
    kicker: '8.5', title: "Flutua ou afunda", sub: "compare as densidades",
    body: `
      <p class="lede">Se um objeto é menos denso que a água, ele afunda só até que a água que ele desloca pese tanto quanto ele: ρ<sub>fluido</sub><i>V</i><sub>sub</sub><i>g</i> = ρ<sub>obj</sub><i>Vg</i>, então</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>resultado</th></tr>
        <tr><td>bloco de madeira</td><td>${M.WOOD.rho}</td><td>flutua, ${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% submerso</td></tr>
        <tr><td>gelo</td><td>${M.ICE.rho}</td><td>flutua, ${f(100 * M.ICE.draft / M.ICE.s, 1)}% submerso</td></tr>
        <tr><td>esfera de aço</td><td>${M.BALL.rho}</td><td>afunda</td></tr>
        <tr><td>navio de aço, média</td><td>${f(M.SHIP.avg, 0)}</td><td>flutua, ${f(M.SHIP.draft * 100, 1)} cm de profundidade</td></tr>
      </table>
      <p>Um iceberg na água do mar fica ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}% submerso. O <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N da esfera não consegue igualar seus ${f(M.BALL.W, 0)} N; o chão empurra o restante para cima. O navio é aço moldado para conter ar.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_objeto / ρ_água", ylabel: "fração submersa", label: "Fração submersa em função da razão de densidades: igual a ela, até 1, onde as coisas afundam", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "afunda →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">Forças, ${f(SC.floatF * 1000, 1)} mm por N. Clique para retirar a água deslocada.</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "Madeira, gelo, uma bola de aço, um navio de aço",
  },
  {
    kicker: '8.6', title: "Continuidade", sub: "o que entra sai",
    body: `
      <p class="lede">A água não pode ser comprimida e o tubo não vaza, então a cada segundo o mesmo volume passa por todas as seções transversais. Essa é a <b>vazão volumétrica</b>, <i>Q</i> = <i>Av</i>:</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>O tubo se estreita até a metade do raio, um quarto da área, então a água acelera quatro vezes: de ${f(M.FLOW.v1, 1)} m/s para ${f(M.FLOW.v2, 1)} m/s. <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s em toda parte.</p>
      <p>Acompanhe a fatia escura de água: na parte larga ela é curta e grossa; na parte estreita o mesmo volume é longo e fino. Um dedo sobre a mangueira faz o mesmo.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "área da seção transversal A (m²)", ylabel: "velocidade v = Q/A (m/s)", cursors: ['flow'], label: "Velocidade em função da área da seção: v cai como 1/A", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">Velocidade, ${f(SC.flowV * 100, 0)} cm por m/s. Clique no tubo para destacar suas duas seções transversais.</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "Um quarto da área, quatro vezes a velocidade",
  },
  {
    kicker: '8.7', title: "Bernoulli", sub: "conservação de energia para um fluido",
    body: `
      <p class="lede">Acompanhe um pouco de água ao longo do tubo. Onde ela acelera, algo precisa empurrá-la para a frente: a pressão atrás dela deve ser maior que a da frente. Então <b>escoamento rápido significa pressão baixa</b>.</p>
      <p>A energia por volume se conserva ao longo do escoamento (fluido ideal, regime estacionário):</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i> (manométrica)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["largo, baixo", "estreito, baixo", "largo, alto"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">Metade da velocidade. Pressão, ${f(SC.bernP * 1e5, 1)} cm por kPa. Clique para colocar as barras ao lado do tubo.</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "Rápida onde é estreito, lenta onde é alto",
  },
  {
    kicker: '8.8', title: "Lei de Torricelli", sub: "um jato saindo de um furo",
    body: `
      <p class="lede">A água sai por um furo a uma profundidade <i>h</i> abaixo da superfície. Aplique Bernoulli da superfície aberta (atmosférica, quase parada) até o jato (atmosférico de novo): os termos de pressão se cancelam, restando ρ<i>gh</i> = ½ρ<i>v</i>², então</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>É a mesma velocidade de uma gota em queda livre por uma altura <i>h</i>. Aqui <i>h</i> começa em ${f(M.TANK.h0, 1)} m, então <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s. Conforme o tanque esvazia, <i>h</i> e <i>v</i> diminuem juntos.</p>
      <p>Depois de sair, cada gota é um projétil: <i>v</i> na horizontal, caindo ${f(M.TANK.yh, 2)} m em ${f(M.jetFlight, 3)} s. Seu alcance é ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)}, ${f(M.jetRange(M.TANK.h0))} m com o tanque cheio.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "altura da água acima do furo h (m)", ylabel: "velocidade do jato v (m/s)", cursors: ['tank'], label: "Velocidade do jato em função da altura da água: raiz quadrada de 2gh", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">Velocidade, ${f(SC.jetV * 100, 0)} cm por m/s. Clique no tanque para decompor a velocidade de uma gota.</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "Um tanque esvaziando por um furo",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `Cada cubo se divide em oito cubos menores. Cada pedaço tem um oitavo da massa e um oitavo do volume, então a mesma densidade. A densidade é uma propriedade do material, não da quantidade que você tem.`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `As pessoas saem, deixando suas áreas de contato na neve. A força total é a mesma, ${f(M.PERSON.W, 0)} N, para as duas; as raquetes de neve a espalham por uma área oito vezes maior, então cada área de contato é empurrada com oito vezes menos intensidade.`,
    facts: () => [["peso W", `${f(M.PERSON.W, 0)} N`], ["sapatos: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["raquetes de neve: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `A coluna mais escura é a água logo acima do mergulhador, com 1 m² de seção. Seu peso, distribuído nesse 1 m², é a pressão manométrica ρgh. Some a atmosfera por cima e você tem a pressão absoluta. As setas vindas de baixo são um pouco maiores que as de cima: os pés do mergulhador estão mais fundos que a cabeça.`,
    facts: s => { const d = M.diveDepth(s.clock); return [["profundidade h", `${f(d, 2)} m`], ["peso da coluna ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["manométrica ρgh", kPa(M.gauge(d))], ["absoluta P₀ + ρgh", kPa(M.pAt(d))], ["em atmosferas", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `A pressão extra do empurrão é a mesma em todas as paredes e nos dois êmbolos. O que muda é a área sobre a qual ela atua: dezesseis vezes a área sob o êmbolo grande, então dezesseis vezes a força.`,
    facts: s => { const p = M.pascal(s.clock); return [["ΔP em todo o fluido", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["pistão pequeno desce d₁", `${f(p.d1 * 100, 1)} cm`], ["pistão grande sobe d₂", `${f(p.d2 * 100, 2)} cm`], ["trabalho F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `As setas em cada face são substituídas pelo empurrão total dessa face, <i>P</i>·<i>A</i> no centro da face. Os quatro lados se cancelam aos pares. Base menos topo é o empuxo, igual ao peso da água que o cubo desloca.`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["para cima na base", `${f(bot, 1)} N`], ["para baixo no topo", `${f(top, 1)} N`], ["F_b = base − topo", `${f(bot - top, 1)} N`], ["ρ V_sub g", `${f(b.Fb, 1)} N`], ["tração T = W − F_b", `${f(b.T, 1)} N`], ["elevação do nível da água", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `Cada bloco azul é a água que o objeto desloca, retirada. Para os que flutuam, ela pesa exatamente o mesmo que o objeto. A esfera de aço desloca todo o seu volume e mesmo assim não basta.`,
    facts: () => [["madeira: W = F_b", `${f(M.WOOD.W, 0)} N`], ["gelo: W = F_b", `${f(M.ICE.W, 0)} N`], ["esfera de aço: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["navio: W = F_b", `${f(M.SHIP.W, 0)} N (${f(M.SHIP.m, 1)} kg de aço)`]] },
  pipe: { text: `As duas seções transversais deslizam para fora. A cada segundo, ${f(M.FLOW.Q * 1000, 0)} L passam por ambas: por ${f(M.FLOW.A1, 3)} m² a ${f(M.FLOW.v1, 1)} m/s e por ${f(M.FLOW.A2, 3)} m² a ${f(M.FLOW.v2, 1)} m/s.`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["a fatia escura: A", `${f(A, 4)} m²`], ["sua velocidade Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `Atrás de cada ponto está sua energia por volume: pressão (clara), cinética ½ρv² (azul) e potencial ρgy (cinza). As partes trocam entre si, mas as pilhas têm sempre a mesma altura. A mesma troca sustenta uma asa: o ar sobre a parte superior curva se move mais rápido, então pressiona menos por cima do que por baixo.`,
    facts: () => Bp.map((p, k) => [`ponto ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `A linha tracejada é a trajetória para a velocidade atual. A gota mostrada 0.25 s após sair tem a mesma velocidade horizontal v com que saiu (cinza, na horizontal) e ganhou g·t para baixo (cinza, na vertical).`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["tempo de queda", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};
