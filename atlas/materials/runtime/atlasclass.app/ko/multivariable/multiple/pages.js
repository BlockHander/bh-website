// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "5장", title: "다중적분", sub: "기둥 하나씩 쌓는 부피",
    body: `
      <p class="lede">단일 적분은 얇은 띠를 더해 넓이를 구합니다. <b>이중적분</b>은 얇은 기둥을 더해 부피를 구하고, <b>삼중적분</b>은 입체를 채우는 작은 상자를 더합니다.</p>
      <p>그림에서는 정사각 격자 위에, 각 칸 중심에서의 지붕 높이만큼 기둥을 세웁니다. 격자가 촘촘해질수록 기둥들의 부피 합이 곡면 아래의 부피에 가까워집니다.</p>
      <p>이 장에서는 이런 합을 정확히 계산하는 방법을 배웁니다. 단일 적분을 다른 단일 적분 안에 반복해서 넣습니다. 영역이 둥글면 극좌표, 원기둥좌표, 구면좌표로 바꿉니다. 일반적인 변수 변환에는 야코비안을 씁니다. 그 과정에서 같은 적분으로 질량과 질량중심도 구합니다.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "곡면 아래의 기둥",
  },
  {
    kicker: '5.1', title: "직사각형 위의 이중적분", sub: "리만 합과 푸비니 정리",
    body: `
      <p class="lede">직사각형 <i>R</i>을 넓이 Δ<i>A</i>의 작은 정사각형으로 자르고, 각각에 높이 <i>f</i>(<i>x</i>, <i>y</i>)의 기둥을 세워 더합니다. 그 극한이 <b>이중적분</b>이며, 곡면 아래의 부피입니다.</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>[0, 2] × [0, 2]에서 <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4이고 각 기둥을 중심에서 잴 때:</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>푸비니 정리</b>로 정확한 값을 구할 수 있습니다. <i>x</i>를 고정하고 <i>y</i>에 대해 적분한 다음, 그 결과를 <i>x</i>에 대해 적분합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>직사각형에서는 어느 순서로 적분해도 답이 같습니다.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n 기둥, 12에 가까워짐",
  },
  {
    kicker: '5.2', title: "일반 영역 위의 이중적분", sub: "적분 구간이 경계를 따른다",
    body: `
      <p class="lede">영역 <i>D</i>가 직사각형이 아니면 안쪽 적분 구간이 함수가 됩니다. 여기서 <i>D</i>는 포물선 <i>y</i> = <i>x</i>²/2과 직선 <i>y</i> = <i>x</i> 사이에 있고, 둘은 <i>x</i> = 0과 <i>x</i> = 2에서 만납니다.</p>
      <p><i>x</i>를 고정합니다. <i>D</i>를 가로지르는 단면은 <i>y</i> = <i>x</i>²/2에서 <i>y</i> = <i>x</i>까지이고, 지붕 <i>z</i> = 1 + <i>y</i> 아래 그 넓이는</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>빨간 단면을 <i>D</i> 위로 쓸고 가며 부피를 더합니다.</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>같은 영역을 다른 쪽에서 읽으면 0 ≤ <i>y</i> ≤ 2이고 <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>)입니다. 적분 순서를 바꾼다는 것은 그림을 보고 적분 구간을 다시 그리는 것입니다. 그대로 베껴서는 안 됩니다. <i>f</i> = 1이면 적분은 <i>D</i>의 넓이이며, 여기서는 2/3입니다.</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "D 위를 쓸고 가는 단면",
  },
  {
    kicker: '5.3', title: "극좌표에서의 이중적분", sub: "dA = r dr dθ",
    body: `
      <p class="lede">둥근 영역은 원과 반직선으로 자르는 편이 쉽습니다. <i>r</i>에서 <i>r</i> + Δ<i>r</i>, θ에서 θ + Δθ까지의 극좌표 상자의 넓이는 <i>r</i> Δ<i>r</i> Δθ에 가깝습니다. 바깥으로 갈수록 넓어지며, 덧붙은 <i>r</i>이 여기서 나옵니다.</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>원판 <i>r</i> ≤ 2 위에서 <i>z</i> = 2 − <i>r</i>²/2 아래의 부피는</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["극좌표 상자", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>정확한 값은 4π ≈ ${f(M.V3, 3)}입니다. 극좌표는 유명한 적분도 해결해 줍니다. 평면 전체에서 ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i>는 π이므로, 직선 전체에서 ∫ e<sup>−<i>x</i>²</sup> <i>dx</i>는 √π입니다.</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "포물면 아래의 극좌표 상자",
  },
  {
    kicker: '5.4', title: "질량과 질량중심", sub: "밀도가 있는 적분",
    body: `
      <p class="lede">밀도 ρ(<i>x</i>, <i>y</i>)(단위 넓이당 질량)를 가진 얇은 판의 질량은 ∬ ρ <i>dA</i>입니다. 판이 균형을 이루는 점인 <b>질량중심</b>은 밀도를 가중치로 한 <i>x</i>와 <i>y</i>의 평균입니다.</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>삼각형 0 ≤ <i>y</i> ≤ 2 − <i>x</i>에서 ρ = 1 + <i>x</i>이면 오른쪽으로 갈수록 밀도가 커집니다. 그림에서는 두께로 나타납니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>따라서 (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR})입니다. 밀도가 고르면 도심 (2/3, 2/3)에서 균형을 이룹니다. 오른쪽의 추가 질량이 균형점을 오른쪽으로 끌고, 오른쪽이 좁기 때문에 조금 아래로도 끕니다.</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "핀 위의 판",
  },
  {
    kicker: '5.5', title: "삼중적분", sub: "입체를 더하기",
    body: `
      <p class="lede"><b>삼중적분</b>은 입체 <i>E</i>를 채우는 작은 상자들에 대해 <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i>를 더합니다. <i>f</i> = 1이면 <i>E</i>의 부피이고, 밀도이면 질량입니다. 입체에서 읽어 낸 적분 구간으로 세 개의 단일 적분을 겹쳐서 계산합니다.</p>
      <p><i>x</i> + <i>y</i> + <i>z</i> = 2가 제1팔분공간에서 잘라 낸 사면체는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>그림에서는 <i>dz</i>를 마지막에 적분하는 순서를 택합니다. 높이 <i>z</i>에서 단면은 삼각형 <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>이고 넓이는 (2 − <i>z</i>)²/2입니다. 단면을 쌓으면</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>삼중적분의 순서는 6가지이며 모두 같은 답이 나옵니다. 적분 구간이 가장 간단한 순서를 고르세요.</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "사면체의 단면",
  },
  {
    kicker: '5.6', title: "원기둥좌표와 구면좌표", sub: "둥근 입체, 둥근 상자",
    body: `
      <p class="lede"><b>원기둥</b>좌표는 극좌표에 높이를 더한 (<i>r</i>, θ, <i>z</i>)이며 <i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ입니다. <b>구면</b>좌표는 원점에서의 거리 ρ, 양의 <i>z</i>축에서 내려온 각 φ, 그리고 같은 θ를 씁니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>빨간 구면 상자는 ρ² sin φ가 어디서 나오는지 보여 줍니다. 각 변의 길이는 대략 Δρ, ρ Δφ, ρ sin φ Δθ입니다.</p>
      <p>구 ρ = 2의 안쪽이면서 원뿔 φ = π/4의 위쪽인 아이스크림콘은 구면좌표에서 상자 하나입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>그 값은 약 ${f(M.V6, 3)}입니다. φ가 π까지 가면 같은 적분이 공 전체인 32π/3 ≈ ${f(M.BALL, 2)}을 줍니다.</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "아이스크림콘과 구면 상자",
  },
  {
    kicker: '5.7', title: "변수 변환", sub: "야코비안",
    body: `
      <p class="lede">치환 <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>), <i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>)는 작은 넓이를 <b>야코비안</b>의 절댓값만큼 늘립니다.</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p><i>x</i> = 2<i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>에서는</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p><i>u</i>, <i>v</i>평면의 단위 정사각형은 꼭짓점이 (0, 0), (2, 1), (3, 0), (1, −1)인 평행사변형으로 옮겨집니다. 그 넓이는 3이고, 넓이 1/16인 파란 칸은 각각 넓이 3/16인 빨간 칸으로 옮겨집니다. 따라서</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>극좌표도 변수 변환입니다. <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ에서 야코비안은 <i>r</i>이며, <i>r</i> <i>dr</i> <i>d</i>θ의 <i>r</i>이 바로 이것입니다.</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "3배로 늘어난 단위 정사각형",
  },
];

export const PLATES = {
  bSurf: { text: "정사각형 [0, 2] × [0, 2] 위의 지붕 z = 4 − x²/2 − y²/4. 그 아래 부피는 12입니다.", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "정사각형마다 기둥 하나, 높이는 정사각형 중심에서의 지붕 높이. 그 합이 리만 합입니다.", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D: 0 ≤ x ≤ 2에서 아래의 포물선 y = x²/2과 위의 직선 y = x 사이.", facts: () => [['area', '2/3']] },
  iSurf: { text: "D 위에만 서 있는 지붕 z = 1 + y.", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "x를 고정한 단면: y는 x²/2에서 x까지. 그 넓이 A(x)가 안쪽 적분이고, 부피는 ∫ A(x) dx입니다.", facts: s => [['x', f(s.iter)], ["y의 범위", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2, r = 2에서 바닥과 만나는 포물면 뚜껑.", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "극좌표 상자: 고리를 부채꼴로 자른 것. 각각 중간 반지름에서 넓이가 r Δr Δθ이므로 바깥쪽이 더 큽니다.", facts: s => { const w = M.WEDGES[s.polar]; return [["부채꼴 × 고리", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "밀도 1단위당 두께 0.25로 그린 삼각형 판: 왼쪽 가장자리의 밀도는 1, 오른쪽 끝의 밀도는 3.", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "핀이 판을 수평으로 받치는 질량중심. 조금 흔들리다가 그대로 있습니다.", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "도심, 밀도가 고를 때의 균형점: 꼭짓점의 평균 (2/3, 2/3).", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "꼭짓점이 (0, 0, 0), (2, 0, 0), (0, 2, 0), (0, 0, 2)인 사면체.", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "높이 z에서의 단면: 제1사분면의 삼각형 x + y ≤ 2 − z.", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "아이스크림콘: 아래는 원뿔 φ = π/4, 위는 구 ρ = 2로 덮인 것.", facts: () => [['volume', f(M.V6, 4)], ["공에서 차지하는 비율", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "두 구, 두 원뿔, 두 반평면으로 둘러싸인 상자. 부피는 약 ρ² sin φ Δρ Δφ Δθ입니다.", facts: () => [["ρ의 범위", "1.3에서 1.7"], ["φ의 범위", "0.42에서 0.67"]] },
  sRho: { text: "원점에서 상자의 먼 모서리까지의 선분: 길이는 ρ, +z에서 내려온 각은 φ, 바닥에 드리운 그림자의 각은 θ입니다.", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "u, v평면의 단위 정사각형. x, y평면과 구별되도록 그 위쪽에 그렸습니다.", facts: () => [['area', '1']] },
  jImage: { text: "x = 2u + v, y = u − v에 의한 정사각형의 상: 넓이가 정사각형의 |J|배인 3인 평행사변형.", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "작은 칸과 그 상. 선형 사상은 모든 칸을 같은 배율 |J| = 3으로 늘립니다.", facts: s => [['cell', `16 중 ${s.jac + 1}`], ['area', '1/16 → 3/16']] },
};
