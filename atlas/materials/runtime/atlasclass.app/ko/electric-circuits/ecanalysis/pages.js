// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "3장", title: "노드 해석과 메시 해석", sub: "어떤 회로든 푸는 두 가지 체계적인 방법",
    body: `
      <p class="lede">직병렬 간소화는 금세 한계에 부딪힙니다. 노드 전압 해석과 메시 전류 해석은 언제나 통합니다. 둘 다 회로를 미지수마다 하나씩의 연립 일차 방정식으로 바꾸며, 손으로도 컴퓨터로도 풀 수 있습니다.</p>
<ul class="rules">
<li><b>노드 전압(노드) 해석</b>은 기준 노드를 정하고, 각 노드에 KCL을 적용하여 나머지 모든 노드의 전압을 구합니다.</li>
<li><b>메시 전류 해석</b>은 평면 회로의 각 창에 순환하는 전류를 하나씩 주고, 각 메시에 KVL을 적용하여 그 전류를 구합니다.</li>
</ul>
<p>그림의 회로에는 미지 노드가 하나(빨강, ${g(M.MEV)} V)와 메시가 둘(파랑, ${g(M.MEI[0])} A와 ${g(M.MEI[1])} A) 있습니다. 어느 쪽 미지수를 구해도 옴의 법칙으로 나머지 모든 전압과 전류를 얻을 수 있습니다. 이 단원에서는 각 방법과 특수한 경우(두 미지수 사이에 어색하게 놓인 전원, 종속 전원), 그리고 둘 중 하나를 고르는 법을 다룹니다.</p>
<p>SPICE 같은 회로 시뮬레이터는 노드 해석의 한 형태(수정 노드 해석)를 사용하여 노드가 수천 개인 회로를 풉니다.</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "노드 하나, 또는 메시 둘",
  },
  {
    kicker: '3.1', title: "노드 전압법", sub: "하나만 빼고 모든 노드에서 KCL",
    body: `
      <p class="lede">풀이 순서는 다음과 같습니다.</p>
<ol class="rules">
<li>보통 가지가 가장 많은 노드를 <b>기준 노드</b>(접지, 0 V)로 고릅니다.</li>
<li>기준 노드에 대한 나머지 각 노드의 전압을 <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, …로 놓습니다.</li>
<li>이 노드들에서 각각 KCL을 쓰되, 저항의 전류는 노드 전압으로 나타냅니다. 노드 <i>j</i>에서 노드 <i>k</i>로 <i>R</i>을 통해 흐르는 전류는 (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>입니다.</li>
<li>방정식을 풉니다.</li>
</ol>
<p>그림에서 각 노드에서 저항을 통해 나가는 전류는 그 노드로 들어오는 전원 전류와 같습니다.</p>
<div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
<p>정리하면 방정식에는 알아 둘 만한 규칙이 있습니다. 대각선에는 각 노드의 컨덕턴스 합, 그 밖의 자리에는 두 노드를 잇는 컨덕턴스에 마이너스를 붙인 값, 오른쪽에는 각 노드로 들어오는 전원 전류가 놓입니다.</p>
<div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
<p>풀면 <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>입니다. 노드 1에서 확인합니다. ${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A. ${N1.R2} Ω 저항의 전류는 ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A이며 노드 2에서 노드 1로 흐릅니다.</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "미지 노드 두 개",
  },
  {
    kicker: '3.2', title: "전압원과 슈퍼노드", sub: "전원이 두 미지 노드를 잇는 경우",
    body: `
      <p class="lede">기준 노드에 연결된 전압원은 그 노드의 전압을 정해 주므로 미지수가 하나 줄어듭니다. 하지만 <b>기준이 아닌 두 노드 사이</b>의 전압원은 더 까다롭습니다. 그 전류는 옴의 법칙으로 쓸 수 없어서, 어느 한 노드에서만 KCL을 쓰면 미지수가 하나 더 생깁니다.</p>
<p>해결책은 <b>슈퍼노드</b>입니다. 두 노드와 전원을 함께 경계로 둘러싸고 그 영역 전체에 KCL을 씁니다(전원의 전류는 영역 안에 머뭅니다). 그러면 전원이 두 번째 방정식을 줍니다.</p>
<div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
<p><i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}을 대입하면 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
<p>이제 전원의 전류는 쉽게 구해집니다. ${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A가 + 단자에서 ${N2.R2} Ω을 통해 나가므로 전원은 ${g(N2.Vs * -M.N2IS)} W를 공급합니다. ${N2.I} A 전류원의 ${N2.I} A는 ${g(M.N2V[0] / N2.R1)} A가 ${N2.R1} Ω으로, ${g(-M.N2IS)} A가 전압원을 지나 계속 흐르는 것으로 나뉩니다.</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "슈퍼노드",
  },
  {
    kicker: '3.3', title: "종속 전원", sub: "방정식 하나 더: 제어 변수",
    body: `
      <p class="lede">종속 전원은 독립 전원과 마찬가지로 자신의 기호(여기서는 ${N3.beta}<i>i<sub>x</sub></i>)로 노드 방정식에 넣습니다. 그런 다음 제어 변수를 노드 전압으로 나타내는 방정식을 하나 더 씁니다.</p>
<p>그림에서 전류 제어 전류원은 ${N3.beta}<i>i<sub>x</sub></i>를 노드 2로 밀어 넣습니다. 여기서 <i>i<sub>x</sub></i>는 첫 번째 ${N3.R1} Ω 저항의 전류입니다.</p>
<div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
<p>제어 방정식을 대입해 풀면 <i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>, <i>i<sub>x</sub></i> = ${g(M.N3IX)} A이므로 종속 전원은 ${g(N3.beta * M.N3IX)} A를 공급합니다.</p>
<p>노드 2를 확인합니다. ${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}. 종속 전원이 있으면 한 가지가 달라집니다. 계수 행렬이 더 이상 대칭이 아니며, 3.1의 깔끔한 "컨덕턴스 합" 규칙도 성립하지 않습니다.</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "노드 해석에서의 종속 전원",
  },
  {
    kicker: '3.4', title: "메시 전류법", sub: "모든 창에서 KVL",
    body: `
      <p class="lede"><b>메시</b>는 안에 다른 루프가 없는 루프, 즉 평면 도면의 한 창입니다. 각 메시에 그 둘레를 도는 전류를 하나씩 줍니다(관례상 시계 방향). 두 메시가 공유하는 가지에는 두 전류의 차가 흐릅니다.</p>
<ol class="rules">
<li>메시 전류 <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, …를 정합니다.</li>
<li>각 메시에서 KVL을 쓰되, 저항의 전압은 <i>R</i>에 그 저항을 지나는 알짜 전류를 곱한 값으로 둡니다.</li>
<li>풉니다.</li>
</ol>
<p>메시 1을 시계 방향으로 돌면 ${ME.V1} V 전원은 전압 상승입니다. 메시 2에서는 ${ME.V2} V 전원에 − 쪽으로 들어가 + 쪽으로 나오므로 이것도 전압 상승입니다.</p>
<div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
<p>노드 방식의 규칙과 거울상입니다. 대각선에는 각 메시의 저항 합(${ME.R1 + ME.R2}과 ${ME.R2 + ME.R3} Ω), 그 밖의 자리에는 공유 저항(${ME.R2} Ω)에 마이너스를 붙인 값이 놓입니다. 풀면 <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>, <i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>입니다.</p>
<p>공유 저항 ${ME.R2} Ω에는 <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A가 아래로 흐르므로, 그 위의 노드는 ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V입니다. 그림에서 안쪽 전하의 흐름은 바깥쪽보다 두 배 빠르게 움직입니다. ${g(M.MEI[0])} A 대 ${g(M.MEI[1])} A입니다.</p>
<p>메시 해석은 평면 회로, 즉 도선이 교차하지 않게 그릴 수 있는 회로에만 쓸 수 있습니다. 노드 해석은 어떤 회로에든 통합니다.</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "메시 전류 두 개",
  },
  {
    kicker: '3.5', title: "전류원과 슈퍼메시", sub: "전원이 두 메시 사이에 있는 경우",
    body: `
      <p class="lede">메시의 바깥 가장자리에 있는 전류원은 그 메시 전류를 정해 줍니다. <b>두 메시가 공유하는</b> 전류원은 양단 전압을 모르므로, 어느 한 메시에서 KVL을 쓰면 미지수가 하나 더 생깁니다.</p>
<p>슈퍼노드에 대응하는 것이 <b>슈퍼메시</b>입니다. 공유 가지를 건너뛰고 두 메시를 한꺼번에 돌며 KVL을 쓰고, 전류원이 나머지 방정식을 줍니다.</p>
<div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
<p>전원은 위를 향하는데, 이는 <i>i</i><sub>2</sub>가 가는 방향이자 <i>i</i><sub>1</sub>과는 반대 방향이므로 <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>입니다. <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}을 대입하면 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
<p>그러면 위쪽 노드 전압은 ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V와 ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V이고, 전류원 자체의 전압은 ${g(M.SMV[0])} V입니다.</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "슈퍼메시",
  },
  {
    kicker: '3.6', title: "방법 고르기", sub: "먼저 방정식 수를 세어 보세요",
    body: `
      <p class="lede">두 방법은 항상 같은 답을 줍니다. 방정식이 더 적은 쪽을 고르세요.</p>
<ul class="rules">
<li><b>노드 해석:</b> 기준이 아닌 노드마다 방정식 하나, 전압원 하나당 하나씩 뺍니다(전압원은 노드 하나를 정하거나 두 노드를 묶습니다).</li>
<li><b>메시 해석:</b> 메시마다 방정식 하나, 전류원 하나당 하나씩 뺍니다.</li>
</ul>
<p>3.4의 회로는 메시가 둘이지만 미지 노드는 하나뿐입니다. 아래쪽 도선을 접지로 하면 ${ME.V1} V 전원이 왼쪽 노드를 ${ME.V1} V로, ${ME.V2} V 전원(+가 아래)이 오른쪽 노드를 ${g(M.MEV3)} V로 정합니다. 따라서 노드 해석은 가운데 노드 <i>v</i>에 대한 방정식 하나면 됩니다.</p>
<div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
<p>메시 해석의 결과와 일치합니다. ${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V. 경험칙: 전압원이 많거나 병렬 가지가 많은 회로는 노드 해석이 유리하고, 직렬 경로에 전류원이 많거나 직렬 소자가 많은 회로는 메시 해석이 유리합니다. 문제가 노드 전압을 물으면 노드 해석이 바로 답에 이르고, 가지 전류를 물으면 메시 해석이 더 간단한 경우가 많습니다.</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "같은 회로, 두 가지 방법",
  },
];

export const PLATES = {
  opCircuit: { text: "8 V 전원과 2 V 전원, 저항 세 개, 창 두 개.", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "메시 전류는 각 창을 돕니다.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "전원으로 전압이 정해지지 않는 유일한 노드.", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "전류원 두 개가 4 Ω으로 이어진 두 노드에 전류를 공급합니다.", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "접지를 기준으로 잰 두 미지 노드 전압.", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["전류 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "기준 노드. 모든 노드 전압은 이 노드를 기준으로 잽니다.", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "기준이 아닌 두 노드 사이의 8 V 전원.", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "슈퍼노드: 안쪽 영역에 대한 KCL이며, 전원 자체의 전류는 상쇄됩니다.", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "16 V 전원, 저항 세 개, 전류 제어 전류원 하나.", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `CCCS: 전류 i_x의 ${N3.beta}배.`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "노드 전압으로 나타낸 제어 전류.", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "메시가 두 개인 회로.", facts: () => [["R₂ 전류", `아래로 ${g(M.MER2)} A`]] },
  meCircuitLoops: { text: "시계 방향 메시 전류. 공유된 4 Ω에는 두 전류의 차가 흐릅니다.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "두 메시가 공유하는 가지에 있는 2 A 전원.", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "메시 전류.", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "슈퍼메시: 전류원을 건너뛰고 바깥쪽을 도는 KVL.", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "노드 해석 관점: 바깥쪽 노드는 전원이 정합니다.", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "유일한 미지수.", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "메시 해석 관점: 창 두 개.", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "메시 전류 두 개, 방정식 두 개.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
