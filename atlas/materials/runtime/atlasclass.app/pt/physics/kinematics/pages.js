// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1);

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:${COLOR.red};stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Cinemática", sub: "a descrição do movimento",
    body: `
      <p class="lede">A cinemática descreve o movimento com três grandezas: onde algo está, com que rapidez se move e como isso está mudando. Ela não pergunta por quê.</p>
      <p>Tudo neste capítulo vem de uma única bola, lançada verticalmente para cima a ${f(M.VY0)} m/s. Depois que sai da mão, a única coisa que age sobre ela é a gravidade, então ela está em <b>queda livre</b>. Isso vale tanto na subida quanto na descida.</p>
      <p>Ela sobe por ${f(M.T / 2)} s, para a ${f(M.H)} m de altura e cai no chão ${f(M.T)} s após o lançamento. A figura roda em metade da velocidade.</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "Uma bola lançada verticalmente para cima",
  },
  {
    kicker: '1.1', title: "Posição", sub: "deslocamento e distância percorrida",
    body: `
      <p class="lede">A <b>posição</b> <i>y</i> é onde a bola está, medida a partir de uma origem. Aqui a origem é o ponto de lançamento, e para cima é positivo.</p>
      <p>O <b>deslocamento</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> é a variação líquida de posição. É um vetor: tem módulo e direção (a seta preta ao lado do eixo).</p>
      <p>A <b>distância percorrida</b> é o comprimento total da trajetória. É um escalar e nunca é negativa.</p>
      <table class="data">
        <tr><th></th><th>deslocamento</th><th>distância</th></tr>
        <tr><td>lançamento → ponto mais alto</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>lançamento → chegada ao chão</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "O eixo de posição",
  },
  {
    kicker: '1.2', title: "Velocidade", sub: "e rapidez, que não é a mesma coisa",
    body: `
      <p class="lede">A <b>velocidade</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} é a rapidez com que a posição muda, com uma direção. A <b>rapidez</b> (módulo da velocidade) é o seu tamanho, sem direção.</p>
      <p>A seta é a velocidade. Ela começa em +${f(M.VY0)} m/s, diminui até zero no ponto mais alto e depois cresce apontando para baixo até −${f(M.VY0)} m/s na chegada ao chão. As rapidezes no lançamento e na chegada são iguais; as velocidades não.</p>
      <p>A mesma distinção vale para as médias em todo o voo:</p>
      <table class="data">
        <tr><td>velocidade média</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>rapidez média</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "Velocidade",
  },
  {
    kicker: '1.3', title: "Aceleração", sub: "a taxa de variação da velocidade",
    body: `
      <p class="lede">A <b>aceleração</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}. Para esta bola, ela é −${f(M.G)} m/s² o tempo todo: na subida, no ponto mais alto e na descida. A seta vermelha nunca muda.</p>
      <p>As bolas fracas formam uma fotografia estroboscópica, uma a cada ${f(tau, 1)} s. Na subida, os espaços diminuem de <i>g</i>τ² = ${f(M.G * tau * tau)} m a cada vez. Na descida, as imagens caem exatamente nas mesmas alturas.</p>
      <p><b>Acelerando ou desacelerando?</b> Compare os sinais. Quando <i>v</i> e <i>a</i> têm sinais opostos, a bola perde velocidade (na subida). Quando têm o mesmo sinal, ganha velocidade (na descida). Ambos são aceleração. Não existe uma “desaceleração” separada.</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "Estroboscópica, a cada " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "Gráficos do movimento", sub: "inclinações e áreas",
    body: `
      <p class="lede">Os três gráficos representam o mesmo voo. O gráfico de posição está desenhado em escala: suas alturas são as alturas reais da bola.</p>
      <ul class="rules">
        <li>inclinação de <i>x</i>–<i>t</i> = velocidade</li>
        <li>inclinação de <i>v</i>–<i>t</i> = aceleração</li>
        <li>área sob <i>v</i>–<i>t</i> = deslocamento</li>
        <li>área sob <i>a</i>–<i>t</i> = variação da velocidade</li>
      </ul>
      <p>Aceleração constante dá uma reta horizontal em <i>a</i>–<i>t</i>, uma reta inclinada em <i>v</i>–<i>t</i> e uma parábola em <i>x</i>–<i>t</i>. Cada gráfico tem uma "potência" a menos que o de cima.</p>
      <p class="hintline">Clique em um gráfico para ver sua inclinação e sua área.</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "Posição, velocidade e aceleração em função do tempo",
  },
  {
    kicker: '1.5', title: "As equações da cinemática", sub: "apenas para aceleração constante",
    body: `
      <p class="lede">Cinco grandezas descrevem este movimento: Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>. Cada equação deixa uma de fora, então escolha a que não tem a grandeza que você não conhece e de que não precisa.</p>
      <table class="data eqs">
        <tr><th>equação</th><th>não contém</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>Que altura ela alcança? No ponto mais alto <i>v</i> = 0, e <i>t</i> não é necessário: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, logo Δ<i>y</i> = ${f(M.H)} m.</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "Um voo, cinco grandezas",
  },
  {
    kicker: '1.6', title: "Lançamento de projéteis", sub: "dois movimentos ao mesmo tempo",
    body: `
      <p class="lede">Uma segunda bola é lançada ao mesmo tempo, com a mesma ${f(M.VY0)} m/s para cima, mais ${f(M.VX)} m/s na horizontal.</p>
      <p>Ela fica na mesma altura da primeira bola o tempo todo e cai no mesmo instante. O movimento vertical é queda livre, e a velocidade horizontal não o altera. Sua sombra no chão avança em passos iguais de ${f(M.VX * tau)} m: o movimento horizontal é uniforme.</p>
      <table class="data cols">
        <tr><th>horizontal · uniforme</th><th>vertical · queda livre</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>No ponto mais alto, só a componente vertical <i>v</i><sub>y</sub> é zero. A bola continua se movendo na horizontal a ${f(M.VX)} m/s.</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "Mesma altura, a cada instante",
  },
  {
    kicker: '1.7', title: "Referenciais", sub: "a velocidade depende de quem observa",
    body: `
      <p class="lede">Toda velocidade é medida em relação a alguma coisa. A chuva cai a ${f(M.RAIN.vr, 1)} m/s na vertical em relação à estrada; para um carro a ${f(M.RAIN.vc, 1)} m/s, ela cai inclinada a ${f(M.vlen(M.V_RC))} m/s.</p>
      <p>Escreva <i>v</i><sub>AB</sub> para "A em relação a B" (R chuva, C carro, G solo). As velocidades se encadeiam, com as letras internas coincidindo:</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>Então <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>, somadas ponta a cauda. Trocar as letras inverte a seta: do carro, a estrada se move para trás, <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>. As duas partes são perpendiculares, então ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}, a ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)}, θ = ${f(M.RAIN_ANGLE, 1)}° da vertical. Quanto mais rápido o carro, maior a inclinação:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "velocidade do carro (m/s)", ylabel: "inclinação θ em relação à vertical (°)", label: "A inclinação da chuva, vista do carro, em função da velocidade do carro",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">Desenhado em 1:1. Setas: ${(RAIN_V * 100).toFixed(0)} cm por m/s. ¼ da velocidade. Clique no triângulo para ver o ângulo.</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "A mesma chuva, dois referenciais",
  },
  {
    kicker: '1.8', title: "Atravessando um rio", sub: "duas velocidades, somadas ponta a cauda",
    body: `
      <p class="lede">A velocidade de um barco em relação à margem é a sua velocidade em relação à água mais a velocidade da água em relação à margem:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>Os dois barcos têm ${f(M.RIVER.vb, 1)} m/s em relação à água, que corre a ${f(M.RIVER.vw, 1)} m/s, e atravessam ${M.RIVER.w} m.</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>apontado direto para a outra margem</th><th>apontado ${deg(M.AIM_UP)}° contra a correnteza</th></tr>
        <tr><td>velocidade</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>tempo</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>deriva</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>Só a componente transversal leva o barco até o outro lado, então apontar direto para a outra margem é o mais rápido; a correnteza apenas o carrega rio abaixo. Para chegar bem em frente, vire contra a correnteza até que ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}.</p>
      <div class="charts">${kchart(KR.map, { xlabel: "rio abaixo (m)", ylabel: "através (m)", label: "Trajetórias dos dois barcos vistas de cima",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "direto para a outra margem"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">Desenhado com 1 m = ${(RIV.s * 100).toFixed(0)} cm. Setas: ${(RIV.v * 100).toFixed(0)} cm por m/s. Mostrado a ${M.RIVER.rate}× a velocidade.</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "Apontado para um lado, levado para outro",
  },
  {
    kicker: "1.9 · AP Physics C", title: "Cinemática com cálculo", sub: "quando a aceleração varia",
    body: `
      <p class="lede">As equações da seção 1.5 exigem <i>a</i> constante. A aceleração deste carro, <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s², diminui até zero em <i>t</i><sub>1</sub> = ${f(M.T1)} s, então integramos. Ele parte do repouso na linha: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0.</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a (m/s²) · área = Δv", label: "Aceleração em função do tempo, área destacada", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v (m/s) · área = Δx, inclinação = a", label: "Velocidade em função do tempo, área destacada", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x (m) · inclinação = v", label: "Posição em função do tempo com a tangente", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">Sombreado = integrais, vermelho = derivadas. 1 m desenhado como ${(PULLS.s * 100).toFixed(0)} cm.</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "Movimento a partir de x(t)", sub: "derivar para descer, integrar para subir",
    body: `
      <p class="lede">Dada <i>x</i>(<i>t</i>), derive. Para <i>x</i> = <i>t</i>³ − 3<i>t</i>:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>Ela parte para a esquerda a ${f(-M.cv(0))} m/s e inverte o sentido em <i>t</i> = ${f(M.T_TURN)} s, <i>x</i> = ${f(M.cx(M.T_TURN))} m. Em 2 s: deslocamento ${f(M.cx(2))} m, distância percorrida ${f(M.cdist(2))} m.</p>
      <p><b>Voltando no caminho inverso</b> exige condições iniciais: de <i>a</i> = 6<i>t</i>, <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub> e <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>; <i>v</i>(0) = −3 e <i>x</i>(0) = 0 dão <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0.</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x (m) · inclinação = v", label: "Posição em função do tempo", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v (m/s) · área = Δx", label: "Velocidade em função do tempo, com a área com sinal sombreada", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a (m/s²) · área = Δv", label: "Aceleração em função do tempo, área destacada", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">A cada 0.2 s; a volta é desenhada na frente.</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `Uma bola em queda livre. Nada a empurra para cima depois do lançamento; ela sobe apenas porque ainda está se movendo para cima, e a gravidade muda essa velocidade em ${M.G.toFixed(2)} m/s a cada segundo.`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["posição y", `${M.y(t).toFixed(2)} m`], ["velocidade v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["aceleração a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `A linha vertical é o eixo de posição. Seu zero é o ponto de lançamento. A marca curta acompanha a altura da bola; a seta preta é o deslocamento a partir do zero, e ele volta a zero quando a bola cai, embora a bola tenha percorrido ${(2 * M.H).toFixed(2)} m.`,
    facts: t => [["posição y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["distância percorrida até agora", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `O comprimento da seta é a rapidez e sua direção é o sinal da velocidade. Ela é desenhada em escala fixa, então o dobro da rapidez dá o dobro do comprimento.`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "nenhuma, por um instante"]] },
  aArrow: { text: `A aceleração é a mesma em todos os instantes, então esta seta nunca muda. Se a bola acelera ou desacelera depende de como o sinal da velocidade se compara ao dela.`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["então a bola está", M.vy(t) > 1e-9 ? "desacelerando" : M.vy(t) < -1e-9 ? "acelerando" : "no ponto mais alto"]] },
  boardX: { text: `A reta vermelha é a tangente neste instante. Sua inclinação (subida sobre avanço) é a velocidade: forte no lançamento, nula no ponto mais alto, forte no outro sentido na chegada.`,
    facts: t => [["inclinação = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `Uma reta, então a inclinação (a aceleração) é constante. A área sombreada entre a reta e o zero é o deslocamento até agora. A área abaixo de zero conta como negativa, então na chegada as duas metades se cancelam.`,
    facts: t => [["inclinação = a", `−${M.G.toFixed(2)} m/s²`], ["área = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `Uma reta horizontal: aceleração constante. A área sombreada é a variação da velocidade até agora, a·t.`,
    facts: t => [["área = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `Dois movimentos independentes ao mesmo tempo: uniforme na horizontal e queda livre na vertical. Cada um é um problema unidimensional com suas próprias equações. Só compartilham o tempo.`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `A seta da velocidade se decompõe em uma parte horizontal que nunca muda e uma parte vertical que se comporta exatamente como a velocidade da primeira bola. Some-as ponta a cauda e você obtém a seta de volta.`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["rapidez √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `A luz vinda de cima achata o movimento sobre o chão. O que sobra é o movimento horizontal: passos iguais em tempos iguais, porque nada atua na horizontal.`,
    facts: t => [["Δx até agora", `${M.x(t).toFixed(2)} m`], ["passo a cada " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `Da estrada, cada gota cai na vertical a ${M.RAIN.vr.toFixed(1)} m/s e o carro passa por baixo dela a ${M.RAIN.vc.toFixed(1)} m/s. Nada aqui é inclinado.`,
    facts: () => [["carro, v_CG", `${M.RAIN.vc.toFixed(2)} m/s para a frente`], ["chuva, v_RG", `${M.RAIN.vr.toFixed(2)} m/s para baixo`], ["trajetória de uma gota", 'vertical']] },
  rainCar: { text: `Do carro, o carro está em repouso. A estrada corre para trás a ${M.RAIN.vc.toFixed(1)} m/s, e cada gota mantém seu movimento para baixo e também se move para trás com a estrada, então seu rastro fica inclinado.`,
    facts: () => [["chuva, v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["inclinação em relação à vertical", `${M.RAIN_ANGLE.toFixed(1)}°`], ["estrada, v_GC", `${M.RAIN.vc.toFixed(2)} m/s para trás`], ['car', "0 m/s"]] },
  rainSum: { text: `Ponta a cauda: comece com a velocidade da chuva em relação ao solo, depois some a velocidade do solo em relação ao carro. A seta da primeira cauda até a última ponta é a chuva vista do carro.`,
    facts: () => [["componente horizontal", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["componente vertical", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `A água se move a ${M.RIVER.vw.toFixed(1)} m/s em relação à margem. Tudo o que flutua, como estas folhas ou um barco, é carregado com essa velocidade somada ao seu próprio movimento em relação à água.`,
    facts: (t, s) => [["correnteza, v_WS", `${M.RIVER.vw.toFixed(2)} m/s correnteza abaixo`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `Apontado direto para a outra margem, o barco a alcança em w/v_b = ${M.crossTime(0).toFixed(1)} s, o menor tempo possível, mas a correnteza o leva ${M.drift(0).toFixed(1)} m rio abaixo. O barco aponta para um lado e se move para outro.`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `Virado ${deg(M.AIM_UP)}° contra a correnteza, sua componente contra a correnteza (${M.RIVER.vb.toFixed(1)} sen θ = ${M.RIVER.vw.toFixed(1)} m/s) cancela a correnteza. Ele chega bem em frente, mas só sobram ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s para atravessar, então leva ${M.crossTime(M.AIM_UP).toFixed(1)} s.`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `Sua aceleração não é constante, então as equações da cinemática da seção 1.5 não valem. Sua velocidade é a área sob a–t até agora, e sua posição, a área sob v–t. As diferenças entre os contornos continuam crescendo, mas cada vez menos, até ficarem iguais quando a = 0.`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t: a inclinação do gráfico v–t, que diminui de forma constante até zero em t₁ = ${M.T1.toFixed(2)} s. Sua taxa de variação, da/dt = −${M.PULL.k.toFixed(1)} m/s³, é chamada de tranco (jerk).`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["área até agora = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t. Derive uma vez para a velocidade, duas vezes para a aceleração. No ponto de inversão, v = 0, mas a = ${M.ca(M.T_TURN).toFixed(1)} m/s²: velocidade zero não significa aceleração zero.`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["então ela está", Math.abs(v) < 0.02 ? "invertendo o sentido" : v * a > 0 ? "acelerando" : a === 0 ? "a = 0, por um instante" : "desacelerando"]]; } },
  cubeLine: { text: `A seta preta é o deslocamento a partir do ponto de partida. A partícula vai 2 m para a esquerda e depois 4 m para a direita: o deslocamento em 2 s é +2 m, mas a distância percorrida é 6 m.`,
    facts: (t, s) => { const u = s.cube.t; return [["posição x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["distância percorrida até agora", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} de ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["rapidez |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s, ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m para baixo`]];
}

