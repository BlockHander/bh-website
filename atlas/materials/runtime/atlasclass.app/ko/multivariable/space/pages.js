// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "1장", title: "벡터와 공간", sub: "모든 점에 세 개의 수",
    body: `
      <p class="lede">일변수 미적분은 직선과 평면 위에서 이루어집니다. 다변수미적분은 공간으로 들어갑니다. 공간에서는 점 하나에 세 개의 수가 필요하고, 방향 하나에 벡터가 필요합니다.</p>
      <p>이 장은 나머지 책이 쓰이는 언어를 만듭니다. 3차원 좌표, 벡터와 그것을 곱하는 두 가지 방법, 그리고 공간에서 가장 단순한 대상인 직선과 평면, 그리고 휘어진 이차곡면입니다.</p>
      <p>그림은 원점에서 점 (3, 2, 4)까지 한 번에 한 축씩 걸어간 다음, 곧장 가는 길을 택합니다. 그 길이 √29는 피타고라스 정리를 두 번 써서 나옵니다.</p>
      <p>이후의 모든 내용이 이 도구 위에 쌓입니다. 접평면에는 법선벡터가 필요하고(3장), 기울기는 벡터이며(4장), 플럭스에는 외적이 필요합니다(7장).</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "세 걸음, 아니면 한 걸음",
  },
  {
    kicker: '1.1', title: "3차원 좌표", sub: "x, y, z와 두 점 사이의 거리",
    body: `
      <p class="lede">서로 수직인 세 축이 원점 <i>O</i>에서 만납니다. 오른손 손가락을 양의 <i>x</i>축 방향으로 펴고 양의 <i>y</i>축 쪽으로 말아 쥐면, 엄지가 양의 <i>z</i>축을 가리킵니다. 이것이 <b>오른손 좌표계</b>이며, 모든 교재가 이것을 씁니다.</p>
      <p>점 <i>P</i>(3, 2, 4)는 <i>O</i>를 반대쪽 꼭짓점으로 하는 3 × 2 × 4 상자의 꼭짓점입니다. <i>O</i>로부터의 거리는 상자의 긴 대각선입니다. 바닥의 대각선은 √(3² + 2²)이고, 이것이 직각삼각형의 한 변이며 다른 한 변은 높이 4입니다.</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>임의의 두 점 사이에서도 같은 생각으로 <b>거리 공식</b>을 얻습니다.</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>(1, −1, 1)에서 (3, 2, 4)까지 좌표의 차는 2, 3, 3이므로 <i>d</i> = √22 ≈ ${f(M.D12, 3)}입니다.</p>
      <p>중심 (<i>a</i>, <i>b</i>, <i>c</i>)로부터 일정한 거리 <i>r</i>에 있는 점들은 <b>구</b>를 이룹니다. (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>². 공간에서 방정식 <i>z</i> = 4는 직선이 아니라 바닥과 평행한 평면 전체입니다.</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "점 (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "벡터", sub: "길이와 방향",
    body: `
      <p class="lede"><b>벡터</b>는 길이와 방향이 있지만 정해진 위치는 없습니다. 성분은 각 축을 따라 얼마나 가는지를 나타냅니다. <b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>이고, <b>i</b>, <b>j</b>, <b>k</b>는 각 축 방향의 단위벡터입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>덧셈</b>은 성분별로 하고, 머리와 꼬리를 이어서 그립니다. <b>v</b>를 <b>u</b>가 끝나는 곳에서 시작하도록 옮기면, 합은 <b>u</b>의 시작점에서 <b>v</b>의 끝점까지입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>합은 두 벡터가 만드는 평행사변형의 대각선이고, <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>입니다.</p>
      <p><b>스칼라배</b>는 모든 성분에 곱합니다. 2<b>u</b> = ⟨4, 2, 4⟩는 길이가 2배이고, −<b>u</b>는 반대쪽을 가리킵니다. 벡터를 그 길이로 나누면 같은 방향의 <b>단위벡터</b>가 됩니다.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v, 머리와 꼬리를 이음",
  },
  {
    kicker: '1.3', title: "내적", sub: "두 벡터가 얼마나 같은 방향인가",
    body: `
      <p class="lede"><b>내적</b>은 대응하는 성분끼리 곱해서 더합니다. 답은 벡터가 아니라 수입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>코사인법칙으로 두 벡터 사이의 각 θ도 잴 수 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>부호가 많은 것을 알려 줍니다. 양수이면 예각, 0이면 두 벡터가 <b>수직</b>(직교), 음수이면 둔각입니다. 그림에서 <b>v</b>는 길이를 유지한 채 돌고, 수치 표시는 <b>u</b> · <b>v</b>가 |<b>u</b>||<b>v</b>| cos θ를 따라가는 것을 보여 줍니다.</p>
      <p><b>v</b>의 <b>u</b>에 대한 <b>정사영</b>은 <b>v</b>가 <b>u</b>의 직선 위에 드리우는 그림자입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>힘 <b>F</b>가 변위 <b>D</b> 동안 한 일은 <b>F</b> · <b>D</b>입니다. 힘 중에서 운동 방향 성분만 셉니다.</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "v가 u 위에 드리운 그림자",
  },
  {
    kicker: '1.4', title: "외적", sub: "두 벡터 모두에 수직인 벡터",
    body: `
      <p class="lede">공간에서 두 벡터의 <b>외적</b>은 둘 모두에 수직인 제3의 벡터입니다. 행렬식으로 계산하면 가장 쉽습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>두 벡터 모두에 수직인지 확인해 봅시다. ⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0이고, ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0입니다.</p>
      <p>그 <b>길이는</b> <b>u</b>와 <b>v</b>가 만드는 평행사변형의 넓이입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>방향은 <b>오른손 법칙</b>을 따릅니다. 손가락을 <b>u</b>에서 <b>v</b> 쪽으로 말아 쥐면 엄지가 <b>u</b> × <b>v</b> 방향을 가리킵니다. 순서를 바꾸면 방향이 뒤집혀 <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>)입니다. 평행한 벡터는 넓이를 만들지 않으므로 외적이 <b>0</b>입니다. 그림에서 <b>v</b>가 돌 때 각이 90°이면 화살표가 가장 깁니다.</p>
      <p>세 번째 벡터 <b>w</b>가 있으면 <b>스칼라 삼중곱</b> |<b>w</b> · (<b>u</b> × <b>v</b>)|는 세 벡터가 만드는 기울어진 상자의 부피입니다.</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "평행사변형 위에 서 있는 u × v",
  },
  {
    kicker: '1.5', title: "공간의 직선", sub: "한 점과 한 방향",
    body: `
      <p class="lede">공간의 직선은 그 위의 한 점 <b>r</b><sub>0</sub>과 방향벡터 <b>d</b>로 정해집니다. 직선 위의 모든 점은 <b>r</b><sub>0</sub>에 <b>d</b>의 어떤 배수를 더한 것입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>좌표별로 쓰면 <b>매개변수 방정식</b> <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 3 − <i>t</i>입니다. 각각을 <i>t</i>에 대해 풀면 <b>대칭 방정식</b>이 됩니다.</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>평면에서 두 직선은 만나거나 평행합니다. 공간에는 세 번째 경우가 있습니다. 파란 직선 ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩은 방향이 ⟨2, 1, −1⟩의 배수가 아니므로 첫 직선과 평행하지 않지만, 둘은 결코 만나지 않습니다. 이런 두 직선을 <b>꼬인 위치</b>에 있다고 합니다.</p>
      <p>둘 사이의 최단 거리는 두 직선 모두에 수직인 <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩ 방향으로 잽니다. 두 기준점을 잇는 벡터를 여기에 정사영하면 |⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}입니다.</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "평면", sub: "한 점과 한 법선",
    body: `
      <p class="lede">평면은 그 위의 한 점 <b>r</b><sub>0</sub>과 평면에 수직인 <b>법선벡터</b> <b>n</b>으로 정해집니다. 점 <b>r</b>이 평면 위에 있는 것은 <b>r</b><sub>0</sub>에서 <b>r</b>로 가는 화살표가 <b>n</b>에 수직일 때, 그리고 그때뿐입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p><b>n</b> = ⟨1, 2, 2⟩이고 <b>r</b><sub>0</sub> = (1, 1, 1)이면 1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0, 곧</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p><i>x</i>, <i>y</i>, <i>z</i>의 계수가 법선이므로, 법선은 평면의 방정식에서 바로 읽을 수 있습니다. 점 (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>)에서 평면 <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i>까지의 거리는 아래와 같고, 원점에서는 |0 − 5|/√9 = 5/3입니다.</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>직선이 평면과 만나는 점을 찾으려면 직선을 대입합니다. 1.5의 직선에서는 (1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5에서 7 + 2<i>t</i> = 5이므로 <i>t</i> = ${M.TMEET}이고 그 점은 (${M.MEET.join(', ').replace(/-/g, '−')})입니다.</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5와 그 법선",
  },
  {
    kicker: '1.7', title: "이차곡면", sub: "이차 방정식을 자취로 알아보기",
    body: `
      <p class="lede"><i>x</i>, <i>y</i>, <i>z</i>의 일차 방정식은 평면입니다. 이차 방정식은 <b>이차곡면</b>입니다. 여섯 가지 모양이 거의 모든 경우를 다루고, 각각 평면 <i>x</i> = <i>k</i>, <i>y</i> = <i>k</i>, <i>z</i> = <i>k</i>와 만나는 곡선인 <b>자취(trace)</b>로 알아봅니다.</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "모두 타원"],
        ["타원포물면", "<i>z</i> = <i>x</i>² + <i>y</i>²", "가로로는 원, 세로로는 포물선"],
        ["쌍곡포물면", "<i>z</i> = <i>x</i>² − <i>y</i>²", "가로로는 쌍곡선, 세로로는 포물선"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "가로로는 원, 축을 지나는 두 교차하는 직선"],
        ["일엽쌍곡면", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "가로로는 원, 세로로는 쌍곡선"],
        ["이엽쌍곡면", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "|<i>z</i>| &gt; 1에서는 원, 그 사이에는 없음"]])}
      <p><b>안장면</b> <i>z</i> = <i>x</i>² − <i>y</i>²은 <i>x</i>축을 따라 오르고 <i>y</i>축을 따라 내리므로, 원점은 한 방향으로는 최소이고 다른 방향으로는 최대입니다. 4장에서는 이런 점을 안장점이라고 부릅니다.</p>
      <p>그림은 한 곡면을 다음 곡면으로 바꿔 갑니다. 빼기 부호의 개수를 세어 보세요. 없으면 곡면이 닫혀 있습니다(타원면). 하나이면 일엽쌍곡면이고, 둘이면 이엽쌍곡면입니다. 한 변수가 1차로만 나타나면 곡면은 포물면입니다.</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "차례로 바뀌는 다섯 가지 이차곡면",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "한 모서리가 원점에, 반대쪽 모서리가 P에 있는 상자. 모서리는 축을 따라 있고 길이는 3, 2, 4입니다.", facts: () => [['edges', '3, 2, 4'], ["바닥의 대각선", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "좌표가 나타내는 세 걸음: x 방향으로 3, y 방향으로 2, z 방향으로 위로 4. 순서는 상관없고, 어느 경로든 같은 모서리에 닿습니다.", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "O에서 P까지의 곧은 경로, 상자의 긴 대각선. 피타고라스 정리를 두 번 써서 그 길이를 구합니다.", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "점 P(3, 2, 4). 어느 점에서든 바닥으로 내려간 다음 각 축까지 걸어가면 좌표를 읽을 수 있습니다.", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["O로부터의 거리", f(M.DIST0, 3)]] },
  u: { text: "원점에서 그린 벡터 u = ⟨2, 1, 2⟩. 다른 어디에 그려도 같은 화살표는 같은 벡터입니다.", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "벡터 v = ⟨1, 3, 0⟩. z성분이 0이므로 평평하게 놓입니다. 복사본이 u의 끝으로 미끄러져 가서 더해집니다.", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v, u의 시작점에서 옮긴 v의 끝점까지: 두 벡터가 만드는 평행사변형의 대각선.", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "단위벡터 û = u/|u|: u의 방향, 길이 1.", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "고정된 벡터 u = ⟨2, 1, 2⟩와 그것을 지나는 직선 전체. v의 그림자가 그 위에 떨어집니다.", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v는 길이 √10을 유지한 채 u와의 각이 변합니다. u와의 내적은 |u||v| cos θ입니다.", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "v의 u 위로의 정사영: v의 끝에서 u의 직선으로 내린 수선의 발. θ < 90°이면 u 방향이고 θ > 90°이면 u의 반대 방향입니다.", facts: s => [["스칼라 성분", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩, 평행사변형의 한 변.", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v, 다른 한 변이 u 쪽으로 다가갔다 멀어집니다. 길이는 √10으로 유지됩니다.", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "u와 v가 만드는 평행사변형. 넓이는 밑변 곱하기 높이, 곧 |u| · |v| sin θ입니다.", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "평행사변형에 수직인 u × v를 원래 길이의 0.4배로 그렸습니다. 오른손 법칙이 어느 쪽을 향하는지 정합니다.", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "−2.6 ≤ t ≤ 1.6에서 그린 직선 r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩. 양쪽으로 끝없이 이어집니다.", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "t = 0일 때의 기준점 r₀ = ⟨1, 0, 3⟩. 직선의 다른 어느 점도 기준점이 될 수 있습니다.", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "방향벡터의 t배를 r₀에 더한 것. t가 변하면 끝점이 직선 전체를 따라 움직입니다.", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "두 번째 직선 ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩. 첫 직선과 평행하지도 않고 만나지도 않습니다. 꼬인 위치의 직선은 3차원 이상에서만 있습니다.", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["최단 거리", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "평면 x + 2y + 2z = 5. 절편은 x = 5, y = 5/2, z = 5/2입니다.", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "r₀ = (1, 1, 1)에서의 법선벡터 n = ⟨1, 2, 2⟩를 원래 길이의 0.6배로 그렸습니다. 성분은 방정식의 계수입니다.", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "평면 안에서 r₀를 도는 점 r과 r₀에서 그 점까지의 벡터 r − r₀. 늘 n에 수직입니다.", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["r₀를 도는 각", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "원점에서 평면까지의 최단 선분은 n을 따라 가며 평면과 (5/9)⟨1, 2, 2⟩에서 만납니다.", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "1.5의 직선은 좌표가 x + 2y + 2z = 5를 만족하는 곳, 곧 t = −1에서 평면과 만납니다.", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "한 장의 곡면이 각 이차곡면에서 다음 곡면으로 바뀝니다. 각각에서 좌표평면에 평행한 모든 단면은 원뿔곡선, 곧 타원, 포물선, 쌍곡선 중 하나입니다.", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
