// Chapter 3, page by page (after the AP Physics 1 organizer, Units 4 and 6, and AP Physics C
// gravitation and orbits). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, V_SCALE, A_SCALE, F_SCALE, ROAD, COASTER, SPACE, ORBIT, WELLS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const cm = x => (x * 100).toFixed(x * 100 < 1 ? 1 : 0);
const deg = r => r * 180 / Math.PI;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });

const lapW = M.period(M.V1, M.BALL.r);
const vb = M.loopV(0), Nb = M.loopN(0), Nt = M.loopN(Math.PI);
const r1 = M.SAT.r1, r2 = M.SAT.r2, RE = M.EARTH.R;
const Kp = 0.5 * M.SAT_M * M.ELL.vp ** 2, Ka = 0.5 * M.SAT_M * M.ELL.va ** 2;
const dE = M.circE(M.SAT.r2) - M.circE(M.SAT.r1), dU = M.Ugrav(M.SAT.r2) - M.Ugrav(M.SAT.r1);
const F1 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMin), F3 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMax);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Movimento circular", sub: "rapidez constante, ainda acelerando",
    body: `
      <p class="lede">Uma bola girada na ponta de um fio mantém a mesma velocidade escalar, mas está acelerando o tempo todo. Sua velocidade muda de <b>direção</b> em cada ponto do círculo.</p>
      <p>A velocidade é um vetor: ela muda se o seu módulo <i>ou</i> a sua direção mudar. Esta bola gira sobre uma mesa lisa a ${f(M.V1, 1)} m/s, presa a um fio de ${f(M.BALL.r)} m; as imagens fracas, a cada ⅛ de volta, estão igualmente espaçadas.</p>
      <table class="data">
        <tr><td><i>v</i> (azul)</td><td>tangente ao círculo</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)} (vermelho)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², para o centro, ⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>${f(lapW)} s por volta</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "tempo (s)", ylabel: "velocidade (m/s)", cursor: 'whirl', label: "Uma componente da velocidade oscila enquanto a velocidade escalar permanece constante",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">Clique na bola para encontrar Δv. ${cm(V_SCALE)} cm por m/s, ${cm(A_SCALE)} cm por m/s².</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Uma bola presa a um fio, vista de cima",
  },
  {
    kicker: '3.1', title: "Força centrípeta", sub: "uma função, não uma nova força",
    body: `
      <p class="lede">A aceleração em direção ao centro exige uma força resultante em direção ao centro: ${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}. Não é um novo tipo de força, e sim qualquer força real que aponte para dentro:</p>
      <table class="data">
        <tr><td>bola presa a um barbante</td><td>tração <i>T</i></td></tr>
        <tr><td>água em um balde girado</td><td>força normal do balde</td></tr>
        <tr><td>carro em uma curva plana</td><td>atrito estático <i>f</i><sub>s</sub></td></tr>
        <tr><td>carro em uma curva inclinada</td><td>parte da força normal</td></tr>
        <tr><td>Lua em torno da Terra</td><td>gravidade <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>Aqui <i>F</i><sub>N</sub> = <i>mg</i>, e ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}: ${f(M.tension(M.V1))} N a ${f(M.V1, 1)} m/s, <b>${f(M.tension(M.V2))} N</b> a ${f(M.V2, 1)} m/s. Dobrando a velocidade, a tração fica quatro vezes maior; reduzindo o raio à metade, ela dobra.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "velocidade v (m/s)", ylabel: "tração T (N)", label: "A tração cresce com o quadrado da velocidade",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">Clique em uma bola: diagrama de corpo livre. ${cm(F_SCALE)} cm por N.</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "2.0 m/s e 4.0 m/s no mesmo fio",
  },
  {
    kicker: '3.2', title: "Um carro em uma curva", sub: "o atrito faz a curva",
    body: `
      <p class="lede">Em uma curva plana, a única força lateral sobre o carro é o <b>atrito estático</b> da pista, em direção ao centro. É estático porque os pneus não derrapam lateralmente; no máximo ele vale μ<sub>s</sub><i>F</i><sub>N</sub>.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}; a massa se cancela:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>Acima dessa velocidade, o carro sai pela tangente: segue em linha reta, sem ser lançado para fora.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "velocidade v (m/s)", ylabel: "atrito necessário (kN)", cursor: 'flatcar', label: "Atrito necessário em função da velocidade e o máximo que a pista pode fornecer",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">máx</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">Clique no carro para ver o diagrama de corpo livre. Desenhado em 1:4; ${cm(ROAD.kN)} cm por kN, ${cm(ROAD.v)} cm por m/s.</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `Uma curva de ${M.CAR.r} m a ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "Girando em um cone", sub: "o fio se inclina",
    body: `
      <p class="lede">Gire uma bola presa a um barbante e o barbante não consegue ficar na horizontal: algo precisa sustentar a bola contra a gravidade. O barbante se inclina para baixo até que sua tração cumpra as duas tarefas.</p>
      <p>Meça θ a partir da vertical. Então a parte horizontal usa sen θ e a parte vertical usa cos θ:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}, então ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>Divida uma equação pela outra e a tração se cancela:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>Aqui um barbante de ${f(M.CONE.L, 1)} m a θ = ${M.CONE.thetaDeg}° descreve um círculo de <i>r</i> = ${f(M.CONE.r)} m, então a bola precisa ter ${f(M.CONE.v)} m/s, dando uma volta a cada ${f(M.period(M.CONE.v, M.CONE.r))} s. Um barbante perfeitamente horizontal é impossível: nada equilibraria <i>mg</i>.</p>
      <p class="hintline">Clique na bola para decompor a tração. Forças em ${cm(F_SCALE)} cm por newton.</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `Um barbante de ${f(M.CONE.L, 1)} m a ${M.CONE.thetaDeg}° da vertical`,
  },
  {
    kicker: '3.4', title: "Círculos verticais", sub: "topo e base de um loop",
    body: `
      <p class="lede">Em um loop vertical, a gravidade entra em cena. Embaixo e em cima, o centro está diretamente acima ou abaixo, então ali a força resultante é vertical: ${tex.inline(String.raw`\frac{mv^2}{r}`)}.</p>
      <table class="data eqs">
        <tr><td>embaixo: ${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>em cima: ${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>O mesmo vale para um balde de água girado sobre a cabeça. Este carrinho de ${M.LOOP.m} kg passa pelo topo do loop a ${f(M.LOOP.vTop, 1)} m/s e chega a ${f(vb, 1)} m/s embaixo; no meio do caminho, parte da força resultante o acelera ou o freia.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "ângulo ao longo do loop a partir da base (°)", ylabel: "força normal (kN)", cursor: 'loop', label: "Força normal ao longo do loop",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">Clique no carrinho para ver os diagramas de corpo livre. Desenhado em 1:5, forças em ${cm(COASTER.kN)} cm por kN.</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `Um loop de ${f(M.LOOP.r, 0)} m, ${f(M.LOOP.vTop, 0)} m/s no topo`,
  },
  {
    kicker: '3.5', title: "Curvas inclinadas", sub: "incline a pista",
    body: `
      <p class="lede">Incline a pista e a força normal se inclina junto, pelo ângulo de inclinação θ. Sua parte horizontal faz o carro curvar, sem nenhum atrito.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>Cada inclinação tem uma velocidade ideal, ${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}: ${f(M.BANK.v)} m/s aqui. Mais rápido, o carro sobe pela pista; mais devagar, desliza para baixo.</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "ângulo de inclinação θ (°)", ylabel: "velocidade ideal (m/s)", label: "Velocidade ideal em função do ângulo de inclinação para uma curva de 10 m",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">Clique no carro para decompor a força normal. Desenhado em 1:4, forças em ${cm(ROAD.kN)} cm por kN.</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `Inclinada a ${M.BANK.thetaDeg}°, sem atrito`,
  },
  {
    kicker: '3.6', title: "Velocidade angular", sub: "v = rω",
    body: `
      <p class="lede">Todo ponto de um disco que gira percorre o mesmo ângulo no mesmo tempo: uma única <b>velocidade angular</b> ω. Pontos mais afastados percorrem mais distância, então se movem mais rápido.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s (ou rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>comprimento de arco; 1 rad quando ${tex.inline(String.raw`s = r`)}</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>velocidade tangencial; ${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>Com ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} rpm; ${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)}), o bloco a ${f(M.DISC.r1)} m se move a ${f(M.DISC.v1)} m/s, e o que está duas vezes mais longe, a ${f(M.DISC.v2)} m/s. Ambos levam ${f(M.DISC.T)} s por volta; a massa não importa.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "distância ao centro r (m)", ylabel: "velocidade v (m/s)", label: "A velocidade cresce em proporção ao raio",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "inclinação = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">Clique no disco para ver um radiano varrido.</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "Gravitação", sub: "toda massa atrai todas as outras",
    body: `
      <p class="lede">Toda massa atrai todas as outras com uma força proporcional às duas massas e inversamente proporcional ao quadrado da distância entre os seus centros.</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg². Estas esferas se atraem com ${f(F1 * 1e6, 0)} μN a ${f(M.SPHERES.rMin, 1)} m (o peso de meio grão de arroz); a uma distância três vezes maior, um nono: ${f(F3 * 1e6, 1)} μN. A Terra dá ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}: ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N sobre uma pessoa de ${M.PERSON} kg, exatamente <i>mg</i>.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "distância entre os centros r (m)", ylabel: "força (μN)", cursor: 'gravity', label: "Força gravitacional em função da distância: inverso do quadrado",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">Clique para comparar as acelerações. ${f(SPACE.uN * 1000, 0)} mm por μN.</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg e ${M.SPHERES.m2} kg de ferro`,
  },
  {
    kicker: '3.8', title: "Órbitas", sub: "gravidade em um fio",
    body: `
      <p class="lede">Um satélite em órbita circular é uma bola presa a um barbante, com a gravidade fazendo o papel do barbante. Para qualquer problema no espaço, comece por <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>A massa do próprio satélite se cancela. Use ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)} e sai a terceira lei de Kepler, <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>raio da órbita</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>T</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>T</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>Órbita mais alta: período maior e velocidade <b>menor</b>. É o oposto do disco, em que todos os pontos têm o mesmo ω e a parte externa se move mais rápido. As órbitas reais são elipses com o planeta em um dos focos (primeira lei de Kepler), varrendo áreas iguais em tempos iguais (a segunda). A próxima página desenha uma.</p>
      <p class="hintline">Mostrado 3600× mais rápido: um segundo aqui é uma hora. 1 m por ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km; ${cm(ORBIT.v)} cm por km/s, ${cm(ORBIT.a)} cm por m/s².</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "Órbitas a 2 e 4 raios terrestres",
  },
  {
    kicker: '3.9', title: "Órbitas elípticas", sub: "áreas iguais em tempos iguais",
    body: `
      <p class="lede">A maioria das órbitas são elipses, com a Terra em um dos focos (primeira lei de Kepler). A gravidade não exerce torque em relação ao centro da Terra, então o momento angular <i>mvr</i><sub>⊥</sub> se conserva. No periélio e no afélio, <i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>periélio, 2 <i>R</i><sub>T</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>afélio, 6 <i>R</i><sub>T</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>Três vezes mais longe, um terço da velocidade. O raio varre áreas iguais em tempos iguais (segunda lei de Kepler); a terceira vale com o semieixo maior <i>a</i> no lugar de <i>r</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "ângulo a partir do perigeu (°)", ylabel: "velocidade (km/s)", cursor: 'kepler', label: "Velocidade ao longo da elipse: máxima no periélio, mínima no afélio",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">Clique para ver o periélio e o afélio. Setores: uma hora cada (azul: o último). 3600×; ${cm(ORBIT.v)} cm por km/s.</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "Perigeu a 2, apogeu a 6 raios terrestres",
  },
  {
    kicker: '3.10', title: "Energia em uma órbita", sub: "energia cinética e potencial se trocam",
    body: `
      <p class="lede">Só a gravidade atua, e ela é conservativa, então o sistema satélite–Terra conserva sua energia mecânica:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>Caindo em direção ao periélio, a gravidade tem uma componente ao longo de <i>v</i>. Ela realiza trabalho positivo: ${tex.inline(String.raw`U = -\frac{GMm}{r}`)} diminui e <i>K</i> aumenta na mesma medida. Subindo, essa mesma componente o desacelera.</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>periélio</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>afélio</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "ângulo a partir do perigeu (°)", ylabel: "energia (GJ)", label: "Energia cinética, potencial e total ao longo da elipse",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">Clique no satélite para decompor a gravidade ao longo de <i>v</i> e perpendicular a ela. ${f(ORBIT.kN * 100, 0)} cm por kN; barras de ${f(ORBIT.GJ * 100, 0)} cm por GJ.</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `Um satélite de ${M.SAT_M} kg, K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "Energia potencial", sub: "U = −GMm/r, zero no infinito",
    body: `
      <p class="lede">Longe do solo, <i>g</i> muda e <i>mgh</i> falha. Adote <i>U</i> = 0 no infinito; integre ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)}:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>Negativa, porque a gravidade realiza trabalho positivo ao trazer <i>m</i> do infinito. Só as diferenças importam, e ${tex.inline(String.raw`-\frac{dU}{dr}`)} devolve <i>F</i><sub>r</sub>. Perto do solo, <i>r</i> = <i>R</i> + <i>h</i> com <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "altura h (raios terrestres)", ylabel: "ΔU a partir do solo (GJ)", label: "mgh em comparação com a variação exata da energia potencial, 1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline"><i>mgh</i> está ${f(100e3 / M.EARTH.R * 100, 1)}% alto a 100 km; clique na curva. 1 m por ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km na horizontal, ${cm(WELLS.GJ)} cm por GJ na vertical, ${cm(WELLS.kN)} cm por kN.</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `U(r) para um satélite de ${M.SAT_M} kg`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "ligado: abaixo de zero",
    body: `
      <p class="lede">Em uma órbita circular ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}, então ${tex.inline(String.raw`K = -\frac{U}{2}`)} e</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>Elevar ${M.SAT_M} kg de 2 para 4 <i>R</i><sub>T</sub> custa ${f(dE / 1e9, 1)} GJ, mas o satélite termina mais lento: <i>U</i> aumenta ${f(dU / 1e9, 1)} GJ, <i>K</i> diminui ${f(dE / 1e9, 1)}. Para chegar a <i>r</i> → ∞ é preciso <i>E</i> ≥ 0:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s a partir do solo, em qualquer direção; ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)} a partir de 2 <i>R</i><sub>T</sub>. Abaixo disso, uma elipse; nesse valor, uma parábola; acima, uma hipérbole.</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "raio da órbita circular (raios terrestres)", ylabel: "energia (GJ)", label: "U(r) com a energia total e a energia cinética de órbitas circulares a 2 e 4 raios terrestres",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "escape: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">T</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">T</tspan>", 6, 12]] })}</div>
      <p class="hintline">Clique em um lançamento para comparar as velocidades. Mostrado ${M.ESC_TIME}×; ${cm(ORBIT.v)} cm por km/s.</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "Lançado horizontalmente a partir de 2 raios terrestres",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `Tome a velocidade em dois instantes, separados por ${f(deg(M.DPHI), 0)}° no círculo, e desenhe as duas a partir de um mesmo ponto. A variação Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub> (vermelho) aponta para o centro do círculo. Reduza o tempo entre elas e Δ<i>v</i>/Δ<i>t</i> se torna exatamente <i>v</i>²/<i>r</i>, sempre voltada para o centro.`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sen(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `Cada bola se reduz a um ponto: seu diagrama de corpo livre. Na vertical, a força da mesa cancela o peso. A única força horizontal é a do fio, então a tração <i>é</i> a força resultante (vermelho), apontando para o pino.`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N, ambas`], [`T a ${f(M.V1, 1)} m/s`, `${f(M.tension(M.V1))} N`], [`T a ${f(M.V2, 1)} m/s`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `O carro se reduz a um ponto: o peso e a normal se cancelam; o atrito estático, voltado para o centro, é a força resultante. A linha tracejada mostra o caminho do carro se o atrito sumisse, no gelo: em linha reta, pela tangente.`,
    facts: () => [["f<sub>e</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>e</sub> F<sub>N</sub> (o limite)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>máx</sub> = √(μ<sub>e</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `A tração se divide em uma parte vertical, que sustenta a bola contra <i>mg</i>, e uma parte horizontal, que aponta para o centro do círculo. A parte horizontal é toda a força resultante (vermelho).`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sen θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tg θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `Diagramas de corpo livre no topo e na base. Na base, a pista empurra para cima e também precisa vencer a gravidade: ${f(Nb / M.LOOP.W, 1)} × o peso. No topo, a pista e a gravidade empurram para baixo, rumo ao centro; juntas, dão <i>mv</i>²/<i>r</i>.`,
    facts: () => [["base: F<sub>N</sub>", `${f(Nb / 1000)} kN a ${f(vb)} m/s`], ["topo: F<sub>N</sub>", `${f(Nt / 1000)} kN a ${f(M.LOOP.vTop)} m/s`], ["peso mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>mín</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `A normal se divide em uma parte vertical, que equilibra exatamente o peso, e uma parte horizontal voltada para o centro. Essa parte horizontal é a força resultante (vermelho). Na velocidade certa, não é preciso atrito.`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sen θ = mv²/r", `${f(M.BANK.Nx)} N`], ["velocidade própria", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `No mesmo intervalo de tempo, os dois blocos giram um radiano. O arco externo é duas vezes mais longo, porque <i>s</i> = <i>r</i>θ. Mesmo tempo, o dobro da distância: o dobro da velocidade.`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["tempo para 1 rad", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `As duas atrações formam um par de ação e reação: mesmo módulo, sentidos opostos, ainda que uma esfera tenha o dobro da massa. As acelerações (vermelho, <i>a</i> = <i>F</i>/<i>m</i>) não são iguais: a esfera mais leve recebe o dobro.`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `Os arcos mostram quanto cada satélite percorre na mesma hora. O interno varre ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°; o externo, apenas ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°. Ao contrário dos pontos de um disco, as órbitas não têm a mesma velocidade angular: quanto mais longe, mais lento em todos os sentidos.`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³, ambos`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `O satélite no periélio e no afélio. Nos dois, <i>v</i> é ⟂ <i>r</i>, então <i>L</i> = <i>mvr</i>. Três vezes mais longe, ele se move três vezes mais devagar. As áreas varridas em uma hora são iguais: uma curta e larga perto da Terra, uma longa e fina longe.`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["área por hora (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `A gravidade (vermelho) se divide em uma parte ao longo da velocidade e outra perpendicular a ela. Só a parte ao longo de <i>v</i> realiza trabalho: acelera o satélite na aproximação e o freia no afastamento. No periélio e no afélio ela se anula, e a velocidade atinge seus extremos.`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>T</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `A linha vermelha é <i>U</i>(<i>R</i>) + <i>mgh</i>, a tangente à curva no solo, com inclinação <i>mg</i>. Vale para <i>h</i> pequeno; mais acima, a curva real se achata à medida que <i>g</i> enfraquece e nunca chega a zero, enquanto a reta cruza zero a um raio terrestre de altura.`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>T</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `As quatro velocidades de lançamento lado a lado, todas na horizontal a partir do mesmo ponto. O sinal de <i>E</i> decide: abaixo de zero, a bola está ligada e volta; em zero, ela mal escapa, com velocidade tendendo a zero ao longe; acima de zero, ela parte com velocidade de sobra.`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
