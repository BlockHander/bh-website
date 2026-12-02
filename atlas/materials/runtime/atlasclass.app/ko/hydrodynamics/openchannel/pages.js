// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: "1장", title: "개수로", sub: "자유 수면이 있는 물",
    body: `
      <p class="lede">관에서는 물이 단면을 가득 채우고 압력이 물을 밀어 낸다. 강, 수로, 방수로에서는 윗면이 공기에 열려 있어서 <b>중력</b>이 흐름을 이끌고, 수심은 자유롭게 변한다.</p>
      <p>이 자유로움이 개수로를 흥미롭게 만든다. 같은 유량이 빠르고 얕게도, 느리고 깊게도 흐를 수 있고, 한쪽에서 다른 쪽으로 바뀔 때는 격렬할 수 있다. 그림에서 물은 깊이 ${f(J.y1, 1)} m, ${f(J.V1, 0)} m/s로 들어와 갑자기 깊이 ${f(J.y2)} m의 난류 롤러로 솟아오른다. 이것이 <b>도수</b>이다.</p>
      <p>이 단원에서는 유체 단원의 도구 두 가지, 즉 흐름을 따른 에너지(베르누이)와 검사 체적의 운동량 균형을 쓰고, 새로운 수 하나를 더한다. 흐름의 속력과 수면파의 속력을 비교하는 <b>프루드 수</b>이다.</p>
      <p class="hintline">실제 속도의 4분의 1로 보여 주며, 수심은 실제보다 세 배 높게 그렸다. 물을 클릭하면 수치를 볼 수 있다.</p>`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "빠르고 얕다가, 느리고 깊게",
  },
  {
    kicker: '1.1', title: "프루드 수", sub: "잔물결이 상류로 갈 수 있을까?",
    body: `
      <p class="lede">깊이 <i>y</i>의 고인 물에 조약돌을 떨어뜨리면 잔물결은 천수파 속력 ${tex.inline(String.raw`c = \sqrt{gy}`)}로 퍼진다. 흐르는 물에서는 여기에 흐름 속력 <i>V</i>가 더해져 실려 간다. 이 둘의 비가 <b>프루드 수</b>이다.</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>느린 흐름(Fr &lt; 1, <b>아임계</b>)에서는 각 물결 고리의 상류 쪽 끝이 여전히 ${f(-SL.up)} m/s로 상류를 향해 기어간다. 하류에서 일어나는 일을 상류에서도 느낄 수 있다는 뜻이다. 빠른 흐름(Fr &gt; 1, <b>초임계</b>)에서는 모든 고리가 휩쓸려 가고, 고리들은 반각 ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}°의 쐐기를 채운다. 초음속 폭음의 원뿔과 같다.</p>
      <p>그러므로 아임계 흐름은 하류(댐이나 수문)에서, 초임계 흐름은 상류에서 제어된다.</p>`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "느린 개울과 빠른 개울의 잔물결",
  },
  {
    kicker: '1.2', title: "비에너지", sub: "하나의 유량, 두 개의 수심",
    body: `
      <p class="lede">수로 바닥에서 잰 흐름의 단위 무게당 에너지는 수심에 속도수두를 더한 값이다. 폭 1 m당 유량이 <i>q</i>이면 <i>V</i> = <i>q</i>/<i>y</i>이다.</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p><i>q</i> = ${f(M.Q1, 1)} m²/s이면 곡선에는 최솟값이 있다. <i>dE</i>/<i>dy</i> = 0으로 놓으면 Fr = 1인 <b>한계수심</b>이 나온다.</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>이보다 큰 <i>E</i>는 모두 아임계와 초임계의 두 <b>대응 수심</b>에서 흐를 수 있다. 수문은 거의 손실 없이 한쪽을 다른 쪽으로 바꾼다. 상류에서 ${f(G.y1, 3)} m, ${f(G.V1)} m/s(Fr ${f(G.Fr1)})이던 흐름이 수문 아래에서 ${f(G.y2, 3)} m, ${f(G.V2)} m/s(Fr ${f(G.Fr2)})가 되며, 둘 다 <i>E</i> = ${f(G.E, 1)} m이다.</p>
      <p>수문을 떠나는 제트는 개구부의 약 ${G.Cc}배로 수축하므로, 수문은 바닥에서 ${f(G.a, 2)} m 위에 있다.</p>`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "비에너지 곡선과 수문",
  },
  {
    kicker: '1.3', title: "도수", sub: "운동량이 결정하고, 에너지는 사라진다",
    body: `
      <p class="lede">빠르고 얕은 흐름이 하류의 더 느린 물과 만나면 부드럽게 섞여 들 수 없다. 뛰어오른다. 롤러를 지나면서 에너지는 보존되지 않지만, 유체 단원의 운동량 균형은 여전히 성립한다. 폭 1 m당 양 끝의 정수압이 운동량 흐름을 바꾼다. 이로부터 <b>공액 수심</b>이 나온다.</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>여기서 <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m, ${f(J.V1, 0)} m/s이므로 Fr<sub>1</sub> = ${f(J.Fr1)}이고, <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m, 유속 ${f(J.V2)} m/s(Fr<sub>2</sub> = ${f(J.Fr2)})이다.</p>
      <p>에너지선은 ${f(J.E1, 3)} m에서 ${f(J.E2, 3)} m로 떨어진다. 손실 수두는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>들어오는 에너지의 ${f(J.frac * 100, 0)}%, 즉 폭 1 m당 약 ${f(J.power / 1000, 1)} kW가 난류와 열로 바뀐다. 방수로가 감세공(stilling basin)으로 끝나는 이유다. 도수는 에너지를 버리기에 가장 안전한 곳이다.</p>`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "도수를 지나며 떨어지는 에너지선",
  },
  {
    kicker: '1.4', title: "등류", sub: "매닝 공식",
    body: `
      <p class="lede">수문과 도수에서 멀리 떨어진 긴 수로에서는 경사 <i>S</i>를 따라 내려가는 중력과 젖은 벽의 마찰이 균형을 이루는 일정한 수심, 곧 <b>등류 수심</b>에 이른다. 기술자들은 매닝의 경험식(SI 단위)으로 수로를 설계한다.</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p><b>경심</b> <i>R</i><sub>h</sub>는 통수 단면적을 <b>윤변</b>으로 나눈 값이다. 이 콘크리트 수로(<i>n</i> = ${C.n}), 폭 ${f(C.b, 1)} m, 수심 ${f(C.y, 1)} m, 1 km당 ${f(C.S * 1000, 0)} m 낙차에서 <i>A</i> = ${f(C.A, 1)} m², <i>P</i> = ${f(C.P, 1)} m, <i>R</i><sub>h</sub> = ${f(C.R, 3)} m이고, <i>V</i> = ${f(C.V)} m/s, <i>Q</i> = ${f(C.Q)} m³/s, 아임계(Fr = ${f(C.Fr)})이다.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "수심 y (m)", ylabel: "유량 Q (m³/s)", cursors: ['manning'], label: "수로의 수심에 따른 유량: Q는 y보다 빠르게 증가한다", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">수심이 오르내리고, 수치도 따라 바뀐다.</p>`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "통수 단면적과 윤변",
  },
  {
    kicker: '1.5', title: "유량 측정", sub: "예연 위어",
    body: `
      <p class="lede">수로의 유량을 재려면 얇은 판 위로 물을 넘치게 한다. 상류의 물은 거의 정지해 있다가 마루 위에서 베르누이의 말대로 가속되며, 월류 수심에 걸쳐 속력 √(2<i>gh</i>)를 적분하면 <b>위어 공식</b>이 나온다.</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i>는 마루 위의 수두이며, 수면이 내려가기 시작하기 전인 상류 4<i>H</i> 이상 떨어진 곳에서 읽는다. <i>C</i><sub>d</sub> ≈ ${Wr.Cd}은 떨어지는 물줄기(<b>나페</b>)의 수축을 반영한다. 마루 폭 ${f(Wr.b, 1)} m, <i>H</i> = ${f(Wr.H, 1)} m이면 <i>Q</i> = ${f(Wr.Q, 3)} m³/s이다.</p>
      <p><i>Q</i>는 <i>H</i><sup>3/2</sup>에 비례해 커지므로, 낮은 수두에서 수위계가 1 cm만 틀려도 영향이 크다. 수두를 두 배로 하면 유량은 2<sup>3/2</sup> = ${f(2 ** 1.5)}배가 된다.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "수두 H (m)", ylabel: "유량 Q (m³/s)", cursors: ['weir'], label: "수두에 따른 위어 유량: Q는 H의 3/2제곱에 비례해 커진다", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "예연 위어를 넘는 물",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `도수는 몇 배의 수심 길이 안에서 빠르고 얕은 흐름을 느리고 깊은 흐름으로 바꾼다. 양쪽의 유량은 같다. 수심은 운동량 균형이 정하고, 롤러가 에너지의 차이를 소산시킨다.`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["손실 수두", `${f(J.loss, 3)} m`]] },
  eline: { text: `에너지선은 수면보다 속도수두 V²/2g만큼 위에 있다. 도수를 지나며 떨어지는데, 그 에너지는 난류 롤러로 간다.`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `아임계: 파도가 흐름보다 빨라서 교란이 상류까지 닿는다. 고리는 한쪽으로 치우치지만 여전히 조약돌을 둘러싼다.`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["상류 쪽 끝의 이동", `상류로 ${f(-SL.up)} m/s`], ["Fr", f(SL.Fr)]] },
  fast: { text: `초임계: 흐름이 파도보다 빨라서 모든 고리가 하류로 실려 가고 상류에는 아무것도 닿지 않는다. 고리는 쐐기 안에 머문다.`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr", f(FA.Fr)], ["쐐기 반각 sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `한 유량에 대한 곡선 E(y). 위쪽 가지는 아임계(대부분 수심), 아래쪽 가지는 초임계(대부분 속도수두)이다. 둘은 한계수심, 곧 q를 나를 수 있는 최소 에너지에서 만난다.`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["y_c에서의 V = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `한 에너지에서 세로선을 그으면 곡선과 두 번 만난다. 이것이 두 대응 수심이다. 손실이 없으면 수문이나 매끄러운 낙차가 흐름을 한쪽에서 다른 쪽으로 바꿀 수 있다.`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["깊은 쪽: y, V, Fr", `${f(G.y1, 3)} m, ${f(G.V1)} m/s, ${f(G.Fr1)}`], ["얕은 쪽: y, V, Fr", `${f(G.y2, 3)} m, ${f(G.V2)} m/s, ${f(G.Fr2)}`]] },
  gate: { text: `물은 수문 뒤에 쌓이고(아임계) 수문 아래로 뿜어져 나온다(초임계). 에너지선은 수평을 유지한다. 잘 만든 수문은 손실이 아주 적다.`,
    facts: () => [['upstream', `${f(G.y1, 3)} m, ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m, ${f(G.V2)} m/s`], ["수축 계수 C_c", G.Cc], ["개도 y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `통수 단면적은 물의 단면이다. 직사각형 수로에서는 b·y이다.`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y (등류 수심)", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `마찰은 물이 수로에 닿는 곳, 즉 바닥과 양쪽 벽 b + 2y에서 생긴다. 자유 수면은 공기와만 닿으므로 세지 않는다.`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `위어는 흐름이 알려진 지점에서 한계수심을 지나게 하므로, 유량은 마루 위의 수두에만 달려 있다.`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `수두는 마루 높이에서 흐트러지지 않은 수면까지 잰다. 수면이 마루 쪽으로 내려가기 시작하지 않을 만큼 충분히 상류에서 재야 한다.`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["수위계는 최소", `상류 ${f(Wr.gauge, 1)} m`]] },
};
