// Chapter 9, page by page (after the AP Physics C: E&M organizer, Unit 1). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, S, E_SCALE, F_SCALE, PL } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} × 10<sup>${p < 0 ? '−' + -p : p}</sup>`; };
const sciT = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} \\times 10^{${p < 0 ? '−' + -p : p}}`; };   // sci() as LaTeX
const cm = x => (x * 100).toFixed(0);
const kNC = x => (x / 1000).toFixed(2);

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
const curve = (x0, x1, fn, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });
const clip = (y, y1) => Math.min(y, y1);
// chart ranges shared with main.js (live cursors)
export const RANGE = {
  induce: { x0: 0, x1: Math.ceil(M.INDUCE.run), y0: -1, y1: 4 },
  coulomb: { x0: 15, x1: 50, y0: 0, y1: 4 },
  line: { x0: 10, x1: 40, y0: -0.4, y1: 0.3 },
  field: { x0: 5, x1: 35, y0: 0, y1: 4 },
  dipole: { x0: 10, x1: 50, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 40, y0: 0, y1: 4 },
  ring: { x0: 0, x1: 60, y0: 0, y1: 1.5 },
  plates: { x0: 0, x1: 12, y0: 0, y1: 14 },
};
const at = (k, x = 0, y = 0.4) => [STATIONS[k] + x, y, 0];
const R = RANGE;

const pairF = r => M.coulomb(M.PAIR.q1, M.PAIR.q2, r);
const inducedSeries = () => curve(0, M.INDUCE.run, t => M.induce(t).Qnet / M.nC, 200);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Carga elétrica", sub: "contada em elétrons",
    body: `
      <p class="lede">Os átomos são formados por partes carregadas: <b>prótons</b> (+) no núcleo, <b>elétrons</b> (−) ao redor dele e nêutrons neutros. Cargas iguais se repelem; cargas opostas se atraem.</p>
      <table class="data">
        <tr><th>partícula</th><th>carga</th><th>massa</th></tr>
        <tr><td>próton</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>elétron</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>nêutron</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>Números iguais: <b>neutro</b>. Elétrons em excesso: <b>negativo</b>. Elétrons em falta: <b>positivo</b>. Ao eletrizar sólidos, só os elétrons se movem, e toda carga é um múltiplo inteiro de <i>e</i>.</p>
      <p><b>Conservação da carga:</b> a carga nunca é criada nem destruída, apenas transferida. Atrite um bastão com pele e um fica com +<i>q</i>, o outro com −<i>q</i>.</p>
      <p class="hintline">Clique nos átomos para achar o elétron extra e o que está faltando.</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "Neutro, negativo, positivo",
  },
  {
    kicker: '9.1', title: "Eletrização de objetos", sub: "quatro formas de mover elétrons",
    body: `
      <p class="lede">Eletrizar nunca cria carga. Apenas move elétrons para um objeto, para fora dele ou através dele.</p>
      <table class="data">
        <tr><td><b>atrito</b></td><td>atrite pele em PVC: os elétrons passam de um para o outro</td></tr>
        <tr><td><b>contato</b></td><td>toque: a carga se espalha num metal e fica parada num isolante</td></tr>
        <tr><td><b>indução</b></td><td>sem contato: afaste os elétrons de um metal e ligue-o à terra</td></tr>
        <tr><td><b>polarização</b></td><td>as moléculas de um isolante se alongam em dipolos</td></tr>
      </table>
      <p>O bastão de ${f(M.ROD.Q / M.nC, 0)} nC chega a ${cm(M.ROD.near)} cm. Os elétrons livres da esfera se acumulam no lado oposto; o aterramento permite que eles escapem. A esfera fica com <b>+${f(M.QG / M.nC)} nC</b>, oposta à do bastão.</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "tempo (s)", ylabel: "carga líquida da esfera (nC)", cursor: 'induce', label: "Carga líquida da esfera ao longo do ciclo de indução",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">O tamanho da conta é a carga superficial σ. Clique na esfera ou no balão.</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "Indução e polarização",
  },
  {
    kicker: '9.2', title: "Lei de Coulomb", sub: "o inverso do quadrado",
    body: `
      <p class="lede">A força entre duas cargas puntiformes cresce com o produto das cargas e diminui com o quadrado da distância.</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C². Use os módulos |<i>q</i>|; os sinais só dizem se há atração ou repulsão. As duas forças formam um par de ação e reação: são iguais, mesmo que uma carga seja o dobro da outra.</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "distância r (cm)", ylabel: "força em cada carga (N)", cursor: 'coulomb', label: "Força em função da distância, diminuindo com 1/r²",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>Qual é a intensidade?</b> Dê a duas pessoas de ${M.PEOPLE.m} kg, a 1 m de distância, 1% a mais de prótons do que de elétrons: ${sci(M.PEOPLE.q)} C cada uma, e <i>F</i> = ${sci(M.PEOPLE.F)} N, o suficiente para acelerar a Terra a ${f(M.PEOPLE.a, 1)} m/s².</p>
      <p class="hintline">${S}× o tamanho real; forças de ${cm(F_SCALE.coulomb)} cm por N. Clique para ver um par de cargas iguais.</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC e −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "Força resultante", sub: "e o ponto de equilíbrio",
    body: `
      <p class="lede">Com várias cargas, ache cada força sobre a sua carga e depois some-as como vetores: <b>superposição</b>.</p>
      <p>Uma carga de prova de +${f(M.LINE.q0 / M.uC, 1)} μC está entre A (+${M.LINE.qA / M.uC} μC) e B (+${M.LINE.qB / M.uC} μC), separadas por ${cm(M.LINE.D)} cm. Ambas a empurram. Os empurrões se equilibram onde</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>O ponto de equilíbrio fica sempre <b>mais perto da carga menor</b>. Ele nem precisa estar entre elas: se B for negativa, ele passa para além de B, em ${cm(M.LINE.xEqUnlike)} cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "posição x (cm)", ylabel: "força resultante sobre q₀ (N)", cursor: 'line', label: "Força resultante sobre a carga de prova em função da posição, passando por zero no ponto de equilíbrio",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">Forças de ${f(F_SCALE.line, 0)} cm por 0.01 N. Clique para colocar a carga de prova no ponto de equilíbrio.</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "Uma carga de prova entre A e B",
  },
  {
    kicker: '9.4', title: "O campo elétrico", sub: "força por unidade de carga",
    body: `
      <p class="lede">Uma carga modifica o espaço ao redor dela. Uma pequena <b>carga de prova</b> positiva <i>q</i><sub>0</sub>, colocada em qualquer ponto, sente uma força; o campo é essa força por coulomb.</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> aponta para longe de <i>Q</i>. Para +<i>Q</i> o campo aponta para fora; para −<i>Q</i>, para dentro. Unidade: N/C.</p>
      <table class="data">
        <tr><td><b>linhas de campo</b></td><td>direção, e a intensidade pela proximidade das linhas; saem das cargas + e chegam nas −</td></tr>
        <tr><td><b>vetores de campo</b></td><td>também o tamanho: ${f(M.pointMag(M.POINT.Q, 0.1), 0)}, ${f(M.pointMag(M.POINT.Q, 0.2), 0)}, ${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C a 10, 20, 30 cm</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "distância r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "Intensidade do campo em função da distância, diminuindo com 1/r²",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">Cada carga desenhada isoladamente, ${S}× o tamanho real; E ${cm(E_SCALE.field * 100)} cm por 100 N/C. A força sobre a carga de prova de +${f(M.POINT.q0 / M.nC, 1)} nC é desenhada com o mesmo comprimento de E. Clique para ver r̂.</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC e −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "O dipolo elétrico", sub: "os campos se somam como vetores",
    body: `
      <p class="lede">Duas cargas opostas ±<i>q</i>, separadas por 2<i>a</i>. <b>E</b> em P é a soma vetorial do campo de cada carga.</p>
      <p><b>No eixo</b>, os dois campos ficam sobre a reta e vence a carga mais próxima:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>Na mediatriz</b>, as partes em <i>y</i> se cancelam e as partes em <i>x</i> se somam:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>Longe, elas viram ${tex.inline(String.raw`4kqa/x^3`)} e ${tex.inline(String.raw`2kqa/y^3`)}: os dois campos quase se cancelam, então E diminui com <b>${tex.inline(String.raw`1/r^3`)}</b>.</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "distância ao centro (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "Campo do dipolo no eixo e na mediatriz em função da distância, com suas aproximações para campo distante",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">Tracejado: 1/r³. ${S}× o tamanho real; E ${cm(E_SCALE.dipole * 100)} cm por 100 N/C. Clique para separar E em E₊ e E₋.</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC, separadas por ${cm(2 * M.DIPOLE.a)} cm`,
  },
  {
    kicker: '9.6', title: "Um bastão carregado", sub: "some as fatias",
    body: `
      <p class="lede">Corte a haste em fatias d<i>x</i>, cada uma com d<i>q</i> = λ d<i>x</i> (${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m). Cada fatia é uma carga puntiforme; integre.</p>
      <p><b>No eixo</b>, a uma distância <i>a</i> além da extremidade:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>Na mediatriz</b>, a uma altura <i>a</i> acima do meio, as partes em <i>x</i> se cancelam:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>Longe (<i>a</i> ≫ <i>L</i>), ambos viram ${tex.inline(String.raw`kQ/a^2`)}, o de uma carga puntiforme. Perto do meio (<i>a</i> ≪ <i>L</i>), fica ${tex.inline(String.raw`2k\lambda/a`)}.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "distância a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "Campo da haste no eixo e na mediatriz em função da distância, com o campo de uma carga puntiforme",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">${S}× o tamanho real; E ${cm(E_SCALE.rod * 100)} cm por 100 N/C. Clique para cortar a haste em ${M.RODE.slices} fatias.</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `+${M.RODE.Q / M.nC} nC em uma haste de ${cm(M.RODE.L)} cm`,
  },
  {
    kicker: '9.7', title: "Um anel de carga", sub: "e um disco",
    body: `
      <p class="lede">Cada pedaço de um anel está à mesma distância de um ponto P do seu eixo. As partes laterais se cancelam; só sobra ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} de cada uma.</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>Zero no centro, ${tex.inline(String.raw`kQ/z^2`)} longe, e um máximo entre os dois, em ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "distância ao longo do eixo z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "Campo do anel ao longo do eixo: zero no centro, um máximo e depois diminuindo",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>Um disco</b> é uma pilha de anéis, d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>Logo acima do centro, ele vale ${tex.inline(String.raw`\sigma/2\varepsilon_0`)}, não zero: o disco tem carga bem embaixo de P.</p>
      <p class="hintline">${S}× o tamanho real; E ${cm(E_SCALE.ring * 100)} cm por 100 N/C, d<i>E</i> ×2. Clique para ver os pedaços.</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `+${(M.RING.Q / M.nC).toFixed(0)} nC em um anel, R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "Um campo uniforme", sub: "lançamento oblíquo, de novo",
    body: `
      <p class="lede">Entre duas placas grandes com cargas opostas, o campo é o mesmo em todo lugar, de + para −. Uma carga ali sente uma força constante e se move como uma bola lançada.</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>Um elétron entra a ${sci(M.PLATES.v0, 1)} m/s; <i>E</i> = ${M.PLATES.E} N/C. A força sobre ele aponta <i>contra</i> <b>E</b>, para a placa +.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s², para cima</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${f(M.PLATES.tCross * 1e9, 1)} ns entre as placas de ${cm(M.PLATES.L)} cm</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm; sai a ${f(M.PLATES.angle, 1)}°</td></tr>
      </table>
      <p>Um próton se desviaria para o outro lado, ${f(M.MP / M.ME, 0)}× menos: ${f(M.PLATES.yProton * 1e6, 1)} μm.</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "Trajetória do elétron: uma parábola entre as placas e depois uma reta",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "fim das placas"] }] })}</div>
      <p class="hintline">Câmera lenta de ~10⁹×; ${PL.S}× o tamanho real; E ${f(PL.E * 100 * 1000, 0)} cm por kN/C. Clique para ver v<sub>x</sub> e v<sub>y</sub>.</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Um elétron entre placas carregadas",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `Os três têm o mesmo núcleo: 6 prótons, +6<i>e</i>. O íon negativo ganhou um elétron extra, puxado para fora aqui. O íon positivo perdeu um; o contorno marca o lugar vazio dele. A carga total é sempre (prótons − elétrons) × <i>e</i>. (Uma caricatura: um átomo real tem cerca de 10⁻¹⁰ m de diâmetro, seu núcleo é 100 000 vezes menor, e os elétrons não orbitam como planetas.)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `O tamanho da bolinha indica a densidade superficial de carga σ na esfera. Com a haste perto e nada conectado, σ é + no lado próximo e − no lado oposto, mas a soma continua sendo zero: os elétrons apenas se moveram. Ao aterrar, os elétrons do lado oposto vão embora. O que fica é retido pela haste e se espalha uniformemente quando a haste se afasta.`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["da ponta do bastão ao centro", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["carga líquida da esfera", `${f(st.Qnet / M.nC)} nC`], ["após o aterramento", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `A parede é isolante, então seus elétrons não conseguem sair das moléculas. Cada molécula apenas se alonga, com a extremidade − voltada para o balão +. As extremidades − estão mais perto, então a atração delas vence a repulsão das extremidades +, e o balão é puxado. O alongamento aqui aumenta com o campo do balão.`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["carga do balão", `+${M.BALLOON.q / M.nC} nC`], ["distância até a parede", `${f(g * 100, 1)} cm`], ["campo do balão na parede", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `Embaixo, um par de cargas iguais à mesma distância: elas se repelem. A carga de +4 μC sente uma força de mesmo módulo que a carga menor nos dois pares. O produto q₁q₂ define o módulo da força, e os sinais definem se há atração ou repulsão.`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["F em 2r", `${f(pairF(2 * r))} N (¼)`], ["par de cargas opostas", 'attract'], ["par de cargas iguais", 'repel']]; } },
  line: { text: `Parada em x<sub>eq</sub>, as duas forças são iguais e opostas, e a força resultante vermelha se anula. Se você a deslocar para qualquer lado, a carga mais próxima a empurra de volta: ao longo desta reta, o ponto é estável. O método: (1) decida onde pode haver equilíbrio, pelo sentido de cada força; (2) iguale as forças e resolva para a distância; (3) confira se ela fica mais perto da carga menor.`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `${cm(M.LINE.xEq)} cm de A`], ["F<sub>A</sub> nesse ponto", `${f(r.FA[0], 3)} N →`], ["F<sub>B</sub> nesse ponto", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `A carga de prova para em 20 cm. r̂ (cinza) é um vetor unitário, de comprimento 1, que aponta da carga para fora, passando pela carga de prova. O campo é ${tex.inline(String.raw`kQ/r^2`)} vezes r̂. Com −Q, a mesma fórmula dá −r̂, então a força sobre uma carga de prova positiva aponta para dentro.`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sen 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `Em cada P, as setas finas são E₊ (de +q, apontando para longe) e E₋ (em direção a −q). No eixo, elas apontam em sentidos opostos e vence a mais próxima. Na mediatriz, elas são iguais: as partes cinzas em y se cancelam e as partes em x se somam. O método para qualquer conjunto de cargas: (1) ache o campo de cada carga em P; (2) veja quais componentes se cancelam por simetria; (3) calcule o restante com seno e cosseno a partir dos lados; (4) some.`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["eixo: E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["mediatriz: cada um", `${f(k / (a * a + y * y), 0)} N/C`], ["mediatriz: 2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `Os dois pontos P se aproximam. A haste foi dividida em ${M.RODE.slices} fatias, cada uma uma carga puntiforme Q/${M.RODE.slices}. As setas dE no P de cima se abrem simetricamente, então as partes laterais se cancelam. A soma vetorial delas já é próxima da integral; mais fatias, mais finas, a tornam exata. Na mediatriz, as integrais usam ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)}, o que dá E<sub>x</sub> = 0 entre limites simétricos, e ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)} para E<sub>y</sub>.`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a (mediatriz)", `${f(b * 100, 1)} cm`], [`soma de ${M.RODE.slices} fatias`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0, se cancela"]]; } },
  ring: { text: `P para no máximo, ${tex.inline(String.raw`z = R/\sqrt{2}`)}. Cada um dos ${M.RING.beads} pedaços dá um dE ao longo da própria reta que o liga ao anel (tracejada). Ao redor do anel, as partes laterais apontam em todas as direções e se cancelam; as partes ao longo do eixo se somam. Cada pedaço tem o mesmo <i>r</i> e o mesmo cos φ, então a integral em θ é simplesmente 2π: ${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}. Para um disco, integre esses anéis de <i>r</i> = 0 até <i>R</i> com ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)}.`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["cada dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `As duas componentes da velocidade, em cinza. v<sub>x</sub> nunca muda; v<sub>y</sub> cresce de modo constante enquanto o elétron está entre as placas, e depois ambas permanecem fixas. É um projétil em que o campo faz o papel da gravidade. Os contornos estroboscópicos estão separados por intervalos de tempo iguais.`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};
