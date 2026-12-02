// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "1장", title: "원자와 결정", sub: "원자는 어떻게 결합하고, 어떻게 쌓이는가",
    body: `
      <p class="lede">구리 전선, 강철 보, 실리콘 칩은 모두 결정입니다. 원자가 모든 방향으로 수십억 번 반복되는 무늬로 쌓여 있습니다. 재료가 어떻게 거동하는지는 원자 자체보다 이 무늬가 상당 부분 정합니다.</p>
      <p>그림은 구리의 가장 작은 반복 조각, 즉 <b>단위포</b>입니다. 각 꼭짓점에 원자가 하나씩 있고 각 면의 중심에 하나씩 있는 정육면체입니다(빨간색). 원자를 점으로 줄이면 정육면체가 보이고, 실제 크기로 키우면 서로 맞닿습니다.</p>
      <p>이 단원은 원자를 붙잡는 결합에서 시작해, 금속의 흔한 결정 구조를 쌓아 올리고, 얼마나 촘촘히 채워지는지 세고, 단위포만으로 금속의 밀도를 예측하고, 결정 속의 면과 방향에 이름을 붙이고, X선으로 이 모든 것을 어떻게 측정하는지 보여 줍니다. 마지막은 실제 고체, 즉 여러 결정이 함께 자란 것이나 결정이 전혀 없는 것입니다.</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "구리의 단위포",
  },
  {
    kicker: '1.1', title: "고체의 결합", sub: "인력, 척력, 그리고 퍼텐셜 우물의 바닥",
    body: `
      <p class="lede">멀리 떨어진 두 원자는 서로를 거의 느끼지 못합니다. 가까워지면 끌어당기고, 너무 가까이 누르면 전자 구름이 겹쳐 밀어냅니다. 둘이 균형을 이루는 거리가 결합 길이입니다.</p>
      <p>그림은 모형 이온쌍입니다. Na<sup>+</sup>(파란색)는 고정되어 있고 Cl<sup>−</sup>(빨간색)가 움직입니다. 에너지는 인력 항과 척력 항의 합입니다.</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p><i>A</i> = ${M.PAIR.A} eV·nm, <i>n</i> = ${M.PAIR.n}입니다. 알짜힘은 곡선이 평평한 곳에서 0이 됩니다. 우물의 바닥인 <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm에서 <i>E</i><sub>0</sub> = ${f(M.E0)} eV입니다. 우물의 깊이가 <b>결합 에너지</b>입니다. 깊은 우물은 높은 녹는점과 뻣뻣한 재료를 뜻하고, 좁고 가파른 우물은 큰 탄성 계수를 뜻합니다.</p>
      <table class="data">
        <tr><th>결합</th><th>방식</th><th>예</th><th>에너지, 방향성</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>재료의 종류마다 한 가지 결합에 의존합니다. 금속은 금속 결합, 세라믹은 이온 결합과 공유 결합, 고분자는 각 사슬을 따라 공유 결합, 사슬 사이는 2차 결합입니다.</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "이온쌍과 그 에너지",
  },
  {
    kicker: '1.2', title: "단위포", sub: "대부분의 금속을 이루는 정육면체 세 가지",
    body: `
      <p class="lede"><b>결정</b>은 <b>격자</b>, 즉 3차원으로 반복되는 무늬 위에 놓인 원자입니다. <b>단위포</b>는 면과 면을 맞대어 쌓으면 결정 전체를 다시 만들 수 있는 가장 작은 상자입니다. 대부분의 금속은 세 가지 단순한 구조 중 하나를 취합니다.</p>
      <table class="data">
        <tr><th>구조</th><th>단위포당 원자 수</th><th>배위수</th><th>예</th></tr>
        <tr><td>단순 입방(SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>폴로늄뿐</td></tr>
        <tr><td>체심 입방(BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>철(α), 크로뮴, 텅스텐</td></tr>
        <tr><td>면심 입방(FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>구리, 알루미늄, 니켈, 금</td></tr>
      </table>
      <p>단위포당 원자 수 세기: 꼭짓점 원자는 8개의 단위포가 나눠 가지므로 <sup>1</sup>⁄<sub>8</sub>로 셉니다. 면의 원자(빨간색)는 2개가 나눠 가지므로 <sup>1</sup>⁄<sub>2</sub>입니다. 체심의 원자(파란색)는 한 단위포에만 속합니다.</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p><b>배위수</b>는 각 원자가 맞닿아 있는 가장 가까운 이웃의 수입니다. 이웃이 많을수록 더 촘촘히 채워집니다.</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "단순, 체심, 면심 입방",
  },
  {
    kicker: '1.3', title: "원자는 얼마나 촘촘히 채워지는가", sub: "반지름에서 구하는 단위포의 모서리 길이와 충전율",
    body: `
      <p class="lede">원자를 반지름 <i>R</i>인 강체 구로 생각하세요. 각 단위포에서 원자는 한 직선을 따라 맞닿으며, 그것이 단위포의 모서리 <i>a</i>를 정합니다.</p>
      <p>BCC에서는 원자가 꼭짓점, 중심, 꼭짓점을 지나는 <b>부피 대각선</b>(빨간색, 왼쪽)을 따라 맞닿습니다. <span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>. FCC에서는 꼭짓점, 면의 중심, 꼭짓점의 <b>면 대각선</b>(오른쪽)을 따라 맞닿습니다. <span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>.</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p><b>원자 충전율</b>은 단위포 중 원자가 차지하는 비율입니다.</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>단순 입방은 ${f(M.APF('sc'))}, BCC는 ${f(M.APF('bcc'))}, FCC는 ${f(M.APF('fcc'))}입니다. 같은 크기의 구를 배열하는 방법 중 ${f(M.APF('fcc'))}를 넘는 것은 없습니다. FCC는 <b>최밀 충전</b> 구조입니다. 충전은 기하 이상의 의미가 있습니다. 금속이 휠 때 미끄러지는 것은 최밀 충전 면입니다(4장).</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "대각선을 따라 맞닿는 구",
  },
  {
    kicker: '1.4', title: "단위포로 구하는 밀도", sub: "단위포 하나의 질량을 단위포 하나의 부피로 나눔",
    body: `
      <p class="lede">결정은 단위포가 반복된 것이므로 결정의 밀도는 단위포의 밀도, 즉 한 단위포 속 원자의 질량을 단위포의 부피로 나눈 값입니다.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p>단위포당 원자 <i>n</i>개, <i>A</i>는 원자량, <i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>, <i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> 원자/mol.</p>
      <p><b>예제: 구리.</b> FCC, <i>R</i> = ${cu[2]} nm, <i>A</i> = ${cu[3]} g/mol. 그러면 <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm이고,</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>측정된 밀도는 ${cu[4]} g/cm<sup>3</sup>입니다.</p>
      <table class="data">
        <tr><th>금속</th><th>구조</th><th><i>R</i> (nm)</th><th>예측한 ρ</th><th>측정한 ρ</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>작은 차이는 실제로 존재합니다. 실제 결정에는 공공과 불순물이 있고(2장), 강체 구의 반지름 자체도 평균값이기 때문입니다.</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "하나의 단위포가 반복된 결정",
  },
  {
    kicker: '1.5', title: "최밀 충전 쌓임", sub: "같은 층에서 나오는 HCP와 FCC",
    body: `
      <p class="lede">같은 크기의 구를 탁자 위에 가능한 한 촘촘히 놓으면 각 구는 여섯 개와 맞닿습니다. 이것이 <b>최밀 충전 층</b> A입니다. 다음 층 B(파란색)는 A의 오목한 곳 절반 위에 놓입니다. 세 번째 층에는 선택지가 있습니다.</p>
      <p>다시 A 위에 놓으면 <b>A B A B …</b>이며, 이것이 <b>육방 최밀 충전</b>(HCP) 구조입니다(왼쪽). 육각 단위포에 원자가 ${M.HCP.n}개이고, 이상적인 높이 대 너비의 비 <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}입니다. 마그네슘, 타이타늄, 아연, 코발트가 HCP입니다.</p>
      <p>A가 덮지 않은 오목한 곳 위에 놓으면 <b>A B C A B C …</b>입니다(C는 빨간색, 오른쪽). 이것이 부피 대각선 방향에서 본 FCC이며, 그 최밀 충전 층은 {111} 면입니다.</p>
      <p>두 쌓임 모두 공간의 같은 비율인 ${f(M.HCP_APF)}를 채우고, 모든 원자에 이웃 ${M.HCP.cn}개를 줍니다. 차이는 최밀 충전 층이 미끄러질 수 있는 방식의 수입니다. FCC에는 최밀 충전 면이 네 묶음 있고, HCP에는 하나뿐입니다. 이것이 FCC인 구리와 알루미늄이 실온에서 쉽게 휘고 HCP인 마그네슘은 성형하기 더 어려운 큰 이유입니다.</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "최밀 충전 층 쌓기",
  },
  {
    kicker: '1.6', title: "방향과 면", sub: "밀러 지수",
    body: `
      <p class="lede">미끄러짐, 회절, 성장은 모두 특정한 방향과 특정한 면에서 일어나므로, 결정에는 각각의 주소가 필요합니다. 그 주소가 단위포 모서리를 단위로 재는 <b>밀러 지수</b>입니다.</p>
      <p><b>방향</b> [<i>uvw</i>](파란색): 화살표 머리의 좌표에서 꼬리의 좌표를 빼고 분수를 없앱니다. (1, 0, 0)에서 (0, 1, ½)까지는 (−1, 1, ½)이므로 방향은 [2̄21]입니다. 위의 막대는 음의 지수를 뜻합니다.</p>
      <p><b>면</b> (<i>hkl</i>)(빨간색): 세 축을 자르는 위치를 읽고, 역수를 취하고, 분수를 없앱니다. 한 축에 평행한 면은 그 축을 ∞에서 자르므로 지수가 0입니다.</p>
      <table class="data">
        <tr><th>절편</th><th>역수</th><th>면</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>면이 원점을 지나면 먼저 원점을 이웃한 꼭짓점으로 옮깁니다. 평행한 면은 지수가 같습니다. (100)은 단위포 모서리 하나만큼씩 떨어진 모든 면입니다. 동등한 면의 모임은 중괄호 {111}로, 동등한 방향의 모임은 꺾쇠괄호 ⟨110⟩으로 씁니다.</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "입방 단위포 속의 면과 방향",
  },
  {
    kicker: '1.7', title: "X선 회절", sub: "면 사이 간격 측정하기",
    body: `
      <p class="lede">X선의 파장은 원자 면 사이 간격에 가까우므로 결정은 X선을 격자처럼 산란시킵니다. 연속된 면에서 반사된 선은 특정한 각에서만 같은 위상으로 나옵니다.</p>
      <p>아래쪽 선은 빨간 선분만큼 더 멀리 갑니다. 그 길이가 2<i>d</i> sin θ입니다. 이것이 파장의 정수배이면 선들이 더해져 검출기에 피크가 나타납니다. 이것이 <b>브래그 법칙</b>입니다.</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>예제.</b> α-철(BCC, <i>a</i> = ${X.a} nm), 코발트 X선 λ = ${X.lambda} nm, (220) 면, 1차:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>회절계는 2θ를 훑으며 피크를 기록합니다. 피크의 각에서 면 간격을 얻고, 그로부터 구조와 단위포 모서리 길이를 얻습니다. 모든 면이 회절하는 것은 아닙니다. BCC에서는 <i>h</i> + <i>k</i> + <i>l</i>이 짝수인 면만, FCC에서는 <i>h</i>, <i>k</i>, <i>l</i>이 모두 홀수이거나 모두 짝수인 면만 회절합니다.</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "브래그 반사",
  },
  {
    kicker: '1.8', title: "결정립과 유리", sub: "다결정과 비결정질 고체",
    body: `
      <p class="lede">금속 주물은 하나의 결정이 아닙니다. 응고하면서 결정이 여러 곳(<b>핵</b>)에서 시작해 각자의 방향으로 자라다가 서로 부딪힙니다. 완성된 결정 하나하나가 <b>결정립</b>이고, 둘이 만나는 곳이 <b>결정립계</b>입니다.</p>
      <p>대부분의 공학용 금속과 세라믹은 <b>다결정질</b>입니다. 결정립은 보통 지름이 마이크로미터에서 밀리미터이며 크기가 중요합니다. 결정립이 작을수록 금속이 강해집니다(4장). 경계가 전혀 없도록 키운 <b>단결정</b>은 경계가 해가 되는 곳에 쓰입니다. 실리콘 웨이퍼와 제트 엔진의 터빈 날개가 그 예입니다.</p>
      <p>방향이 제각각인 결정립으로 이루어진 다결정은 <b>등방성</b>입니다. 결정립 하나하나는 <b>이방성</b>이지만, 다결정은 모든 방향에서 성질이 같습니다.</p>
      <p>어떤 고체는 결코 결정화하지 않습니다. 충분히 빠르게 식히거나, 분자가 너무 어색해서 정렬하지 못하면 액체의 무질서를 그대로 간직해 장거리 무늬가 전혀 없습니다(오른쪽). 이것이 <b>비결정질</b> 또는 <b>비정질</b> 고체입니다. 창문 유리, 일부가 그런 대부분의 고분자, 금속 유리가 그 예입니다.</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "자라나는 결정립과 유리",
  },
];

export const PLATES = {
  fcccell: { text: "구리의 단위포: 면심 입방. 꼭짓점 원자 여덟 개는 각각 여덟 개의 단위포가 나눠 갖고, 면의 원자 여섯 개(빨간색)는 각각 두 개가 나눠 가져, 단위포당 원자 네 개입니다.", facts: () => [['structure', 'FCC'], ["단위포 모서리 a", `${aCu.toFixed(4)} nm`], ["단위포당 원자 수", `${C.fcc.n}`]] },
  ecurve: { text: "원자 쌍의 퍼텐셜 에너지와 거리의 관계: 멀리서는 인력(−A/r)이 우세하고, 가까이서는 척력(B/rⁿ)이 우세합니다. 힘은 기울기에 음의 부호를 붙인 것입니다.", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "최솟값: 알짜힘이 0이 되는 평형 거리. 그 깊이가 결합 에너지입니다.", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺(파란색)는 고정되고 Cl⁻(빨간색)가 움직입니다. 화살표는 Cl⁻에 작용하는 알짜힘으로, 인력이 우세하면 안쪽, 눌려 있으면 바깥쪽을 향합니다.", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "단순 입방: 꼭짓점에만 원자가 하나씩 있습니다. 각각 이웃 6개와 맞닿습니다. 성기게 채워져 있고, 폴로늄만 이 구조입니다.", facts: () => [["단위포당 원자 수", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "체심 입방: 꼭짓점에 더해 중심에 원자가 하나(파란색) 있고, 이 원자는 여덟 꼭짓점 모두와 맞닿습니다.", facts: () => [["단위포당 원자 수", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "면심 입방: 꼭짓점에 더해 각 면에 원자가 하나씩(빨간색) 있습니다. 각 원자는 다른 12개와 맞닿습니다. 최밀 충전입니다.", facts: () => [["단위포당 원자 수", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "원자를 실제 크기로 그린 BCC: 꼭짓점 원자끼리는 맞닿지 않고, 중심 원자만 맞닿습니다.", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "부피 대각선에는 꼭짓점, 중심, 꼭짓점이 놓입니다. 반지름 네 개 길이이며 √3·a입니다.", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "원자를 실제 크기로 그린 FCC: 각 면의 원자는 그 면의 네 꼭짓점과 맞닿습니다.", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "면 대각선에는 꼭짓점, 면의 중심, 꼭짓점이 놓입니다. 반지름 네 개 길이이며 √2·a입니다.", facts: () => [['√2·a', '4R']] },
  block: { text: `작은 구리 결정: 단위포 ${4 ** 3}개. 지름이 1 밀리미터인 실제 결정에는 약 10¹⁹개가 있습니다.`, facts: () => [["표시한 단위포", `${4 ** 3}`], ["예측한 ρ", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "단위포 하나: 부피 a³ 안에 원자 네 개의 질량이 들어 있습니다. 단위포 모서리 길이의 정수배만큼 옮기면 똑같은 자리에 놓입니다. 이것이 결정이 되는 이유입니다.", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "육방 최밀 충전: A B A B …, 세 번째 층이 첫 번째 층 바로 위에 놓입니다.", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["이상적인 c/a", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "같은 층을 A B C(C는 빨간색)로 쌓은 것: 면심 입방을 부피 대각선 방향에서 본 모습.", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "기준 단위포: 원점은 꼭짓점, 축은 모서리를 따르며, 모든 길이는 단위포 모서리 a를 단위로 합니다.", facts: () => [['units', 'a']] },
  plane: { text: "면: 절편 → 역수 → 분수 없애기. 축에 평행하면 절편은 ∞, 지수는 0입니다.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "방향: 머리 빼기 꼬리를 가장 작은 정수로 맞추어 대괄호 안에 씁니다.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "거리 d만큼 떨어진 원자의 평행한 면. 입방 결정에서 d는 a와 지수에만 달려 있습니다.", facts: () => [["d (입방정)", 'a/√(h²+k²+l²)']] },
  rays: { text: "X선은 θ로 들어와 θ로 나가며 반사되는 것처럼 보입니다. 각 면이 조금씩 되돌려 보내고, 위상이 같지 않으면 서로 상쇄됩니다.", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "아래쪽 선의 추가 경로 2d sin θ. 파장의 정수배이면 회절 피크가 나타납니다.", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sin θ", `${M.pathDiff(th).toFixed(2)} λ`], ["여기서의 브래그 각", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "각을 훑을 때 검출기가 기록하는 것: 거의 아무것도 없다가, 브래그 법칙이 성립하는 곳에서 뾰족한 피크가 나타납니다.", facts: () => [["최고점", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "응고하는 다결정: 결정이 서로 다른 핵에서 자라며, 각 격자는 제 방향으로 돌아 있다가 결정립계에서 만납니다.", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "결정립 하나: 단결정. 그 경계는 격자가 이웃의 격자와 어긋나서 만나는 곳입니다.", facts: () => [['inside', "하나의 방향"]] },
  glass: { text: "비정질 고체: 원자가 이웃과 대략 알맞은 간격을 두고 있지만 반복되는 무늬는 없습니다.", facts: () => [["장거리 질서", 'none']] },
};
