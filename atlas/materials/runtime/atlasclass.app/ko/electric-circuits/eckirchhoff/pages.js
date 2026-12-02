// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "2장", title: "키르히호프 법칙", sub: "노드에서의 전류, 루프를 도는 전압",
    body: `
      <p class="lede">옴의 법칙은 소자 하나를 기술합니다. 구스타프 키르히호프가 1845년에 세운 두 법칙은 소자들이 어떻게 연결되는지를 기술합니다. 접합점에 전하가 쌓이지 않고, 닫힌 경로를 한 바퀴 돌아도 에너지를 얻지 않는다는 것입니다.</p>
<p>그림은 이 단원이 계속 돌아오는 회로, <b>사다리 회로</b>입니다. ${L.V} V 전원, 직렬 ${L.R1} Ω, 접지로 내려가는 ${L.R2} Ω, 가로지르는 ${L.R3} Ω, 내려가는 ${L.R4} Ω으로 이루어져 있습니다. 파랑으로 표시한 노드 전압은 ${g(M.V1)}, ${g(M.V2)}, ${g(M.V3)} V입니다. 이 값을 구하는 방법은 단원의 나머지 부분에서 보여 줍니다.</p>
<ul class="rules">
<li><b>노드, 가지, 루프</b>: 기본 용어</li>
<li><b>키르히호프 전류 법칙</b>(KCL)과 <b>전압 법칙</b>(KVL)</li>
<li><b>직렬</b>과 <b>병렬</b> 저항, 그리고 <b>전압 분배</b>와 <b>전류 분배</b></li>
<li>회로망을 하나의 <b>등가 저항</b>으로 줄이는 방법, 그리고 직렬도 병렬도 아닌 회로망을 위한 <b>Δ–Y</b> 변환</li>
</ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "사다리 회로",
  },
  {
    kicker: '2.1', title: "노드, 가지, 루프", sub: "회로가 어떻게 연결되어 있는지 말하는 용어",
    body: `
      <p class="lede"><b>가지</b>는 단자가 둘인 소자 하나입니다. <b>노드</b>는 가지들이 만나는 점이며, 이상적인 도선으로 이어진 것은 도선이 아무리 길어도 하나의 노드입니다. <b>루프</b>는 같은 노드를 두 번 지나지 않는 모든 닫힌 경로입니다.</p>
<p>사다리 회로에는 가지 <i>b</i> = ${M.COUNT.b}개(전원 하나와 저항 넷)와 노드 <i>n</i> = ${M.COUNT.n}개가 있습니다. 노드 1, 2, 3과, 모두 하나의 노드인 아래쪽 도선입니다. 아래쪽 노드를 0 V의 기준인 <b>접지</b>로 고릅니다.</p>
<p>모든 루프가 새로운 정보를 주는 것은 아닙니다. <b>독립</b> 루프의 수는 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
<p>평면 회로(도선이 교차하지 않게 그린 회로)에서는 독립 루프를 도면의 빈 창인 <b>메시</b>로 잡을 수 있습니다. 여기서는 파란 루프 두 개입니다. 사다리 전체를 도는 바깥 루프는 세 번째 루프이지만 두 메시의 합입니다.</p>
<p>따라서 사다리 회로에는 독립 노드 방정식 ${M.COUNT.n - 1}개(기준을 뺀 노드마다 하나)와 독립 루프 방정식 ${M.LOOPS}개, 모두 ${M.COUNT.b}개가 있으며, 이는 미지의 가지 전류 ${M.COUNT.b}개와 하나씩 대응합니다.</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "노드, 가지, 메시",
  },
  {
    kicker: '2.2', title: "키르히호프 전류 법칙", sub: "노드로 들어온 것은 나갑니다",
    body: `
      <p class="lede"><b>KCL:</b> 어떤 노드에서든 나가는 전류의 대수 합은 영입니다. 같은 말로, 들어오는 전류와 나가는 전류가 같습니다.</p>
<div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
<p>전하가 보존되고 노드는 전하를 저장할 수 없기 때문에 성립합니다. 나가는 전류를 양, 들어오는 전류를 음으로 세면 사다리 회로의 노드 2에서는 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
<p>${L.R1} Ω을 지나 온 ${g(M.I1)} A는 갈라집니다. ${L.R2} Ω을 통해 아래로 ${g(M.I2)} A, ${L.R3} Ω을 지나 계속 ${g(M.I3)} A입니다. 그림에서 안쪽 전하의 흐름은 ${L.R2} Ω을 지나고, 바깥쪽 흐름은 ${L.R3} Ω과 ${L.R4} Ω을 지납니다. 둘 다 전원과 ${L.R1} Ω을 공유합니다.</p>
<p>KCL은 회로의 일부를 둘러싼 어떤 닫힌 면(<b>슈퍼노드</b>)에도 성립합니다. 경계를 지나는 전류의 합은 영입니다. 노드 2와 3을 함께 둘러싸면 ${g(M.I1)} A가 들어오고 ${g(M.I2)} + ${g(M.I3)} A가 ${L.R2} Ω과 ${L.R4} Ω을 통해 나갑니다.</p>
<p>두 가지 결론이 나옵니다. <b>직렬</b>(사이의 노드에 다른 것이 없이 차례로 이어진)로 연결된 소자에는 같은 전류가 흐릅니다. 그리고 전류원은 개방 회로와 직렬로 놓을 수 없습니다.</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "노드 2에서 만나는 전류",
  },
  {
    kicker: '2.3', title: "키르히호프 전압 법칙", sub: "어떤 루프를 돌아도 전압의 합은 영입니다",
    body: `
      <p class="lede"><b>KVL:</b> 어떤 닫힌 루프를 돌아도 전압의 대수 합은 영입니다.</p>
<div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
<p>전압은 전위의 차이이기 때문에 성립합니다. 루프를 한 바퀴 돌면 출발한 곳, 곧 같은 전위로 돌아옵니다. 그래프는 파란 걸음꾼이 바깥 루프를 시계 방향으로 돌 때의 전위를 따라갑니다. 전원을 지나며 ${L.V} V 올라간 뒤 저항을 하나씩 지나며 내려옵니다.</p>
<div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
<p>저항의 전압 강하는 <i>iR</i>입니다. ${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V, ${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V, ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V. 이상적인 도선은 아무것도 더하지 않아서, 도선을 따라 그래프는 평평합니다.</p>
<p>부호 규칙을 지키면 합이 틀리지 않습니다. 돌아가면서 − 단자로 들어가 + 단자로 나올 때는 그 전압을 더하고(상승), + 단자로 먼저 들어갈 때는 뺍니다(강하). 루프를 어느 방향으로 돌아도 같은 방정식이 나오며, 부호만 반대입니다.</p>
<p>두 가지 결론이 나옵니다. <b>병렬</b>(같은 두 노드 사이에 연결된) 소자는 전압이 같습니다. 그리고 전압원은 단락 회로 양단에 놓을 수 없습니다.</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "바깥 루프를 한 바퀴 걷기",
  },
  {
    kicker: '2.4', title: "직렬 저항과 전압 분배", sub: "전류는 하나, 전압은 나누어 가짐",
    body: `
      <p class="lede">직렬 저항에는 하나의 전류 <i>i</i>가 흐르므로 KVL에서 <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯입니다. 곧 하나의 저항처럼 동작하며 그 값은 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
<p>전원 전압은 저항에 비례하여 나뉩니다. <i>R</i><sub>2</sub> 양단은 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
<p>이것이 전자공학에서 가장 많이 쓰이는 결과 중 하나인 <b>전압 분배</b>입니다. <i>v<sub>s</sub></i> = ${M.DIV.V} V, <i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ, <i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ이면 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
<p>그림에서 <i>R</i><sub>2</sub>는 ${g(0.25)}에서 10 kΩ까지 변합니다. <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub>일 때 <i>v</i><sub>out</sub>은 전원의 절반이고, <i>R</i><sub>2</sub>가 커질수록 전원 전압 전체에 가까워집니다. 가변 저항기(슬라이딩 접점이 있는 저항)는 손으로 분배비를 정하는 분배기입니다.</p>
<p>이 공식은 출력에서 전류를 끌어 쓰는 것이 없다고 가정합니다. <i>R</i><sub>2</sub> 양단의 부하는 그것과 병렬이 되어 <i>v</i><sub>out</sub>을 낮춥니다. 이를 고려하는 방법은 4장에서 다룹니다.</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "분배기와 그 출력",
  },
  {
    kicker: '2.5', title: "병렬 저항과 전류 분배", sub: "전압은 하나, 전류는 나누어 가짐",
    body: `
      <p class="lede">병렬 저항은 하나의 전압 <i>v</i>를 공유하므로 KCL에서 <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯입니다. 컨덕턴스가 더해집니다.</p>
<div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
<p>등가 저항은 언제나 그 묶음에서 가장 작은 저항보다 작습니다. 들어오는 전류는 <b>컨덕턴스</b>에 비례하여 나뉘므로 저항이 작은 쪽이 더 큰 몫을 가져갑니다. 저항 두 개일 때는 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
<p>엇갈림에 주의하세요. <i>i</i><sub>1</sub>의 분자에는 <i>R</i><sub>2</sub>가 옵니다. 그림에서 ${M.CDIV.I} A가 ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω으로 들어가므로 전압은 ${g(M.CDIV_V)} V이고 다음과 같습니다.</p>
<div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
<p>컨덕턴스가 두 배이면 전류도 두 배입니다. 빨간 전하의 흐름이 파란 흐름보다 두 배 빠르게 움직입니다.</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "전류 분배기",
  },
  {
    kicker: '2.6', title: "등가 저항", sub: "직병렬 회로망 줄이기",
    body: `
      <p class="lede">직렬과 병렬 결합만으로 이루어진 회로망은 한 단계씩 하나의 저항으로 줄일 수 있습니다. 전원에서 가장 먼 끝에서부터 작업합니다.</p>
<ol class="rules">
<li><i>R</i><sub>3</sub>과 <i>R</i><sub>4</sub>에는 같은 전류가 흐르므로 직렬입니다. ${L.R3} + ${L.R4} = ${M.R34} Ω.</li>
<li>그 ${M.R34} Ω과 <i>R</i><sub>2</sub>는 노드 2와 접지를 공유하므로 병렬입니다. ${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω.</li>
<li>그것과 <i>R</i><sub>1</sub>은 직렬입니다. ${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>.</li>
</ol>
<p>전원이 보는 저항은 ${g(M.REQ)} Ω이므로 ${L.V}/${g(M.REQ)} = ${g(M.I1)} A를 공급합니다. 이제 분배 법칙을 써서 거꾸로 펼칩니다.</p>
<ul class="rules">
<li>노드 2는 ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V입니다(분배 법칙으로는 ${L.V} × ${g(M.R234)}/${g(M.REQ)}).</li>
<li>전류 분배로 ${g(M.I1)} A는 ${L.R2} Ω을 지나는 ${g(M.I2)} A와 ${L.R3} Ω과 ${L.R4} Ω을 지나는 ${g(M.I3)} A로 나뉩니다.</li>
<li>노드 3은 ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V입니다.</li>
</ul>
<p>이는 앞 페이지에서 KCL과 KVL로 확인한 값과 같습니다. 이런 식으로 줄어들지 않는 회로망(예를 들어 브리지)에는 다음 페이지의 Δ–Y 변환이나 3장의 체계적인 방법을 쓰세요.</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "세 단계로 줄인 사다리 회로",
  },
  {
    kicker: '2.7', title: "델타-와이 변환", sub: "저항이 직렬도 병렬도 아닐 때",
    body: `
      <p class="lede">노드 a, b, c 사이에 삼각형(<b>Δ</b>, 파이)으로 이어진 저항 세 개는, 그 노드들에서 보이는 것을 바꾸지 않고 중심점에서 만나는 세 개(<b>Y</b>, 티)로 바꿀 수 있습니다.</p>
<p>각 Δ 저항은 마주 보는 노드의 이름을 따릅니다. <i>R<sub>a</sub></i>는 b와 c 사이에 있습니다. 그러면 Y의 각 팔은 그 노드 옆의 두 Δ 저항의 곱을 세 저항의 합으로 나눈 값입니다.</p>
<div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
<p>${M.DELTA.Ra}, ${M.DELTA.Rb}, ${M.DELTA.Rc} Ω의 Δ(합 ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω)에서는 <i>R</i><sub>1</sub> = ${g(M.Y.R1)}, <i>R</i><sub>2</sub> = ${g(M.Y.R2)}, <i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω입니다.</p>
<p>a와 b에서 확인해 보세요. Δ에서 <i>R<sub>c</sub></i>는 <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i>와 병렬입니다. ${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω. Y에서 <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω. 같습니다.</p>
<p>반대로 Y에서 Δ로 바꿀 때는 나눗셈이 다릅니다. 각 Δ 저항은 Y 팔들의 곱을 둘씩 짝지어 더한 값을 그 맞은편 Y 팔로 나눈 값입니다. ${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}. 균형 잡힌 회로망이 가장 간단합니다. 같은 저항 <i>R</i> 세 개의 Δ는 <i>R</i>/3의 Y입니다(${M.EQUAL.R} Ω은 ${M.EQUAL.Y} Ω이 됩니다).</p>
<p>이 변환으로 미지 저항을 재는 휘트스톤 브리지 같은 브리지 회로를 풀 수 있습니다. 그 안의 Δ 하나를 Y로 바꾸면 회로망이 직병렬이 됩니다.</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "Δ와 그 등가 Y",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "전원 하나와 저항 넷. 파랑: 접지에 대한 각 노드의 전압.", facts: () => [["노드 1", `${g(M.V1)} V`], ["노드 2", `${g(M.V2)} V`], ["노드 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "각 소자가 하나의 가지입니다. 전원 하나와 저항 넷.", facts: () => [["가지 b", `${M.COUNT.b}`]] },
  ndNodes: { text: "빨간 점이 노드를 나타냅니다. 아래쪽 두 점은 한 도선 위에 있으므로 하나의 노드, 곧 접지입니다.", facts: () => [["노드 n", `${M.COUNT.n}`], ["KCL 방정식", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "두 메시. 이들의 KVL 방정식은 독립이며, 다른 루프의 방정식은 이들의 합입니다.", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "전하의 두 흐름: 안쪽은 R₂를, 바깥쪽은 R₃과 R₄를 지납니다.", facts: () => [["R₁을 지남", `${g(M.I1)} A`]] },
  kclNode: { text: "노드 2. R₁을 지나 도착한 것은 R₂와 R₃을 지나 나갑니다.", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["나가는 전류의 합", '0']] },
  kclArrows: { text: "노드 2의 세 전류의 기준 방향.", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "바깥 루프: 전원, R₁, R₃, R₄를 지납니다.", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "걸음꾼은 한 번 실행할 때마다 바깥 루프를 시계 방향으로 한 바퀴 돕니다.", facts: s => [["여기서의 전위", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "걸은 거리에 대한 전위: 전원에서 올라가고, 저항마다 내려가며, 도선을 따라서는 평평합니다. 출발한 값으로 돌아옵니다.", facts: () => [['rise', `${L.V} V`], ["전압 강하 합계", `${g(M.V1)} V`]] },
  kvlNow: { text: "접지에 대한 걸음꾼의 전위.", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "직렬 한 쌍에 걸린 전원.", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "고정 저항.", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "변하는 저항. 24 V 중 그 저항의 몫은 R₂/(R₁ + R₂)입니다.", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "R₂ 양단의 출력 단자. 아무것도 연결되어 있지 않아 전류를 끌어 쓰지 않습니다.", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "R₂에 대한 v_out. R₂ = R₁일 때 전원의 절반이며, 24 V에는 결코 이르지 못합니다.", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "이상적인 전류원: 전압에 관계없이 6 A.", facts: () => [['i', `${M.CDIV.I} A`], ["양단 전압 v", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "더 작은 저항이므로 더 큰 몫.", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "저항이 두 배이면 전류는 절반.", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "두 저항이 같은 두 노드 사이에 놓여 있습니다.", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "1단계: 만든 그대로의 사다리 회로.", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "2단계: 직렬인 R₃과 R₄.", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "3단계: 그것과 R₂의 병렬.", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "4단계: 저항 하나. 전원은 R_eq를 보며 V/R_eq를 공급합니다.", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "Δ: 각 저항에 마주 보는 노드의 이름을 붙임.", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "등가 Y. 각 팔은 그 노드 옆의 두 Δ 저항의 곱을 합으로 나눈 값입니다.", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "세 단자. 어느 두 단자 사이에서도 Δ와 Y는 같은 값을 측정합니다.", facts: () => [["R_ab (Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab (Y)", `${g(M.RAB_Y)} Ω`]] },
};
