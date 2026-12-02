// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "3장", title: "삼각함수와 극좌표 함수", sub: "돌고, 또 돌아가다",
    body: `
      <p class="lede">점 하나가 원을 따라 돕니다. 그 높이는 오르고 내리고 다시 오르며 영원히 되풀이됩니다. 그 높이와 너비를 나타내는 함수가 <b>사인</b>과 <b>코사인</b>이며, 이 장의 모든 것이 여기서 자라납니다.</p>
      <p>그림은 점 하나를 <b>단위원</b>(반지름 1) 위에서 돌립니다. 오른쪽으로 옮겨 놓은 높이가 각 θ에 대한 ${tex.inline(String.raw`y = \sin\theta`)}의 그래프를 그립니다. 4분의 1바퀴에서 1까지 오르고, 반 바퀴에서 0으로 돌아오고, −1까지 내려갔다가, 한 바퀴, 곧 θ = 2π가 지나면 출발점으로 돌아옵니다.</p>
      <p>이 장은 원에서 삼각함수를 만들고(3.1–3.4), 조석, 바퀴, 계절을 나타내는 <b>사인 곡선형 함수</b>로 다듬고(3.5–3.7), 탄젠트와 역함수, 역수를 더하고(3.8–3.11), 이들을 잇는 항등식(3.12)을 다룹니다. 끝으로 점을 거리와 각으로 나타내는 <b>극좌표</b>와 그것이 그리는 곡선(3.13–3.15)으로 마칩니다.</p>
      <p>AP Precalculus의 Unit 3이며, 시험의 약 30–35%입니다.</p>
`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "단위원과 사인 곡선",
  },
  {
    kicker: '3.1', title: "주기 현상", sub: "같은 패턴이 되풀이된다",
    body: `
      <p class="lede">출력이 일정한 간격으로 되풀이되면 함수는 <b>주기적</b>입니다. 모든 <i>x</i>에 대해 <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>)인 양수 <i>k</i>가 있습니다. 그런 <i>k</i> 중 가장 작은 것이 <b>주기</b>입니다.</p>
      <p>조석, 낮의 길이, 심장 박동, 도는 바퀴는 모두 주기적입니다. 그래프의 한 주기, 곧 한 <b>사이클</b>이 함수 전체를 정합니다. 다른 모든 사이클은 주기의 배수만큼 옮긴 복사본입니다.</p>
      <p>그림은 주기가 ${M.PER.P}인 ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)}의 그래프입니다. 빨간 부분이 한 사이클이고, ${M.PER.P} 떨어진 두 빨간 점은 항상 같은 높이에 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>한 사이클에서 일어나는 일은 모든 사이클에서 일어납니다. <i>g</i>는 <i>x</i> = 2/3에서 최댓값 ${g(M.G1MAX)}에 이르므로 모든 정수 <i>k</i>에 대해 2/3 + 4<i>k</i>에서도 그렇습니다. 증가하거나 감소하는 구간, 아래로 또는 위로 볼록한 구간도 같은 식으로 되풀이됩니다. 평균변화율도 마찬가지로, 정확히 한 주기인 어떤 구간에서도 함수가 시작한 곳에서 끝나므로 0입니다.</p>
`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "한 사이클, 되풀이됨",
  },
  {
    kicker: '3.2', title: "사인, 코사인, 탄젠트", sub: "반지름으로 잰 각",
    body: `
      <p class="lede"><b>표준 위치</b>의 각은 양의 <i>x</i>축에서 시작해 반시계 방향으로(음의 각이면 시계 방향으로) 돌아 <b>동경</b>에 이릅니다. <b>라디안</b>으로 나타낸 각의 크기는 그 각이 잘라 내는 호를 반지름으로 잰 값입니다.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>단위원에서 파란 호의 길이는 θ 자체이고, 반지름이 ${R2}인 원에서 빨간 호는 그 ${R2}배입니다. <b>θ = ${X2}</b> 라디안일 때 빨간 호는 ${g(M.arc(R2, X2))}이고, ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°입니다.</p>
      <p>동경이 반지름 <i>r</i>인 원과 만나는 점을 (<i>x</i>, <i>y</i>)라 하면, 삼각형들이 닮음이므로 세 비는 <i>r</i>에 따라 달라지지 않습니다.</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>반지름 ${R2}에서 θ = ${X2}일 때 점은 (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)})이므로 sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)}이고 cos ${X2} = ${f(Math.cos(X2), 3)}입니다. 단위원에서는 <i>r</i> = 1이고 점은 (cos θ, sin θ)입니다. 탄젠트는 동경의 기울기입니다.</p>
      <p>정수 바퀴만큼 차이 나는 각 θ와 θ + 2π<i>k</i>는 동경이 같으므로 사인, 코사인, 탄젠트도 같습니다.</p>
`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "반지름으로 잰 호로서의 각",
  },
  {
    kicker: '3.3', title: "사인과 코사인의 함숫값", sub: "특수각과 그 부호",
    body: `
      <p class="lede">몇몇 각의 정확한 값은 두 삼각형에서 나옵니다. 변이 1, 1, √2인 45°–45°–90° 삼각형과 변이 1, √3, 2인 30°–60°–90° 삼각형이며, 빗변이 1이 되게 단위원 안에 그렸습니다.</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>다른 모든 특수각은 이 수들을 다시 씁니다. 그 각의 <b>기준각</b>은 동경과 <i>x</i>축이 이루는 예각입니다. 값의 크기는 그 각의 것이고, 부호는 해당 사분면에서 점의 좌표 부호를 따릅니다.</p>
      <p><b>예.</b> θ = ${p(M.VAL_EX)}은 제2사분면에서 끝나며 기준각은 ${p(M.refAngle(M.VAL_EX))}입니다. 그곳에서 <i>x</i> &lt; 0이고 <i>y</i> &gt; 0입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>사분면별 부호: 제1사분면에서는 셋 다 양수, 제2사분면에서는 사인만, 제3사분면에서는 탄젠트만, 제4사분면에서는 코사인만 양수입니다. 그리고 점이 단위원 위에 있으므로 모든 각에서 ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)}이며, 두 값은 모두 [−1, 1]에 있습니다.</p>
`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "단위원의 특수한 점",
  },
  {
    kicker: '3.4', title: "사인과 코사인 함수의 그래프", sub: "펼쳐 놓은 원",
    body: `
      <p class="lede">θ가 커지면 단위원 위의 점은 돌고 또 돕니다. θ에 대한 <i>y</i>좌표의 그래프가 사인 곡선이고, <i>x</i>좌표의 그래프가 코사인 곡선입니다.</p>
      <p>두 함수 모두 모든 실수를 입력으로 받고 [−1, 1]의 값을 냅니다. 주기는 둘 다 2π입니다. 한 사이클이 시작하는 곳이 다릅니다.</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sin <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>그림의 단면을 임의의 <i>x</i>에서 읽어 보세요. 빨간 점은 sin <i>x</i>, 파란 점은 cos <i>x</i>입니다. 한쪽이 최대나 최소이면 다른 쪽은 0입니다.</p>
      <ul class="rules">
        <li><b>사인은 홀함수</b>입니다. sin(−<i>x</i>) = −sin <i>x</i>, 그래프는 원점 대칭입니다.</li>
        <li><b>코사인은 짝함수</b>입니다. cos(−<i>x</i>) = cos <i>x</i>, 그래프는 <i>y</i>축 대칭입니다.</li>
        <li>사인은 점이 원의 오른쪽을 오르는 (−π/2, π/2)에서 증가하고 (π/2, 3π/2)에서 감소합니다. 코사인은 (0, π)에서 감소하고 (π, 2π)에서 증가합니다.</li>
      </ul>
      <p>둘 다 주기적입니다. 사인의 영점은 <i>k</i>π, 최댓값은 π/2 + 2<i>k</i>π에 있고, 코사인의 영점은 π/2 + <i>k</i>π, 최댓값은 2<i>k</i>π에 있습니다.</p>
`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "나란히 놓은 sin x와 cos x",
  },
  {
    kicker: '3.5', title: "사인 곡선형 함수", sub: "진폭, 중심선, 주기",
    body: `
      <p class="lede"><b>사인 곡선형 함수</b>는 사인을 변환한 모든 함수입니다. 코사인도 그중 하나로, 사인을 왼쪽으로 π/2만큼 옮긴 ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}입니다.</p>
      <p>모든 사인 곡선형 함수는 최댓값과 최솟값 사이를 오갑니다. 그 특징은 다음과 같습니다.</p>
      <ul class="rules">
        <li><b>중심선</b>: 그 한가운데를 지나는 수평선, ${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}.</li>
        <li><b>진폭</b>: 중심선에서 최댓값까지의 거리, ${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}.</li>
        <li><b>주기</b>: 한 사이클의 길이이며, <b>진동수</b>는 1/주기, 곧 입력 단위당 사이클 수입니다.</li>
      </ul>
      <p><b>예.</b> 그림의 사인 곡선형 함수는 최댓값이 ${M.SIN5.max}, 최솟값이 ${M.SIN5.min}이고 ${M.SIN5.P}마다 되풀이됩니다. 그러므로 중심선은 <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}, 진폭은 (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}, 진동수는 1/${M.SIN5.P}이며,</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>빨간 접선을 따라가 보세요. 중심선 위에서는 그래프가 위로 볼록하고, 아래에서는 아래로 볼록합니다. 중심선을 지날 때마다 <b>변곡점</b>에서 오목성이 바뀌며, 그곳이 가장 가파른 곳이기도 합니다.</p>
`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "사인 곡선형 함수의 중심선, 진폭, 주기",
  },
  {
    kicker: '3.6', title: "사인 곡선형 함수의 변환", sub: "네 수가 모든 파동을 만든다",
    body: `
      <p class="lede">모든 사인 곡선형 함수는 ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)} 꼴로 쓸 수 있습니다(코사인으로도 마찬가지). 각 수는 하나의 일을 합니다.</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b>는 진폭, 곧 세로 늘리기입니다. <i>a</i> &lt; 0이면 그래프를 중심선에 대해 대칭이동하기도 합니다.</li>
        <li><b><i>b</i></b>는 가로 줄이기입니다. 주기가 ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}이 됩니다.</li>
        <li><b><i>h</i></b>는 위상 이동입니다. 0에서 시작하던 사이클이 <i>x</i> = <i>h</i>에서 시작합니다.</li>
        <li><b><i>d</i></b>는 세로 이동입니다. 중심선이 <i>y</i> = <i>d</i>가 됩니다.</li>
      </ul>
      <p>CED는 같은 것을 <i>c</i> = −<i>h</i>로 놓고 ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)}로 씁니다. 그림은 회색 ${tex.inline(String.raw`\sin x`)}를 수 하나씩 바꿔 빨간 곡선으로 만듭니다.</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>진폭 ${M.EX6.a}, 주기 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}, 오른쪽으로 위상 이동 ${p(M.EX6.c)}, 중심선 <i>y</i> = ${M.EX6.d}입니다. 따라서 치역은 [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}]이고, 사이클은 (${p(M.EX6.c)}, ${M.EX6.d})에서 시작하며, 첫 최댓값은 4분의 1주기 뒤인 <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}에서 나옵니다. <i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}.</p>
      <p>괄호 안의 순서에 주의하세요. ${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)}은 π/2가 아니라 π/4만큼 옮깁니다. 먼저 <i>b</i>로 묶어 내세요.</p>
`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "늘리고, 줄이고, 밀고, 들어 올린 sin x",
  },
  {
    kicker: '3.7', title: "사인 곡선형 함수의 상황과 자료 모형화", sub: "함수로 쓴 바퀴",
    body: `
      <p class="lede">부드럽게 되풀이되는 것은 무엇이든 사인 곡선형 함수로 모형화할 수 있습니다. 최댓값, 최솟값, 주기, 사이클이 시작하는 곳을 읽으면 네 수가 따라 나옵니다.</p>
      <p><b>예.</b> 반지름이 ${W.R} m인 관람차의 중심은 지상 ${W.C} m에 있고 ${W.P}분에 한 바퀴 돕니다. 탑승객은 <i>t</i> = 0에 맨 아래에서 탑니다.</p>
      <ul class="rules">
        <li>가장 낮은 곳 ${W.C - W.R} m, 가장 높은 곳 ${W.C + W.R} m: 중심선 ${W.C}, 진폭 ${W.R}.</li>
        <li>주기 ${W.P}분이므로 <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}.</li>
        <li>탑승이 최솟값에서 시작하므로 −cos 꼴이며, 위상 이동은 필요 없습니다.</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>${W.EX}분 뒤 <i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m입니다. 탑승객은 ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)}인 동안, 곧 <i>t</i> = ${g(M.ABOVE7[0])}에서 ${g(M.ABOVE7[1])}분까지 ${W.LEVEL} m 위에 있습니다. 한 바퀴 중 ${g(M.ABOVE7[1] - M.ABOVE7[0])}분입니다.</p>
      <p><b>자료</b>에서는 표에서 같은 수를 읽습니다. 가장 큰 값과 가장 작은 값의 차의 절반이 진폭이고, 둘의 평균이 중심선이며, 두 봉우리 사이의 시간이 주기입니다. 계산기의 사인 곡선형 회귀가 최소제곱법으로 이들을 맞춰 줍니다.</p>
`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "시간에 따른 탑승객의 높이",
  },
  {
    kicker: '3.8', title: "탄젠트 함수", sub: "무한대로 달려가는 기울기",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)}는 동경의 기울기입니다. 동경을 연장해 수직선 <i>x</i> = 1과 만나게 하면, 만나는 점의 높이가 tan θ입니다.</p>
      <p>θ가 π/2에 가까워지면 동경이 서고, 만나는 점은 한없이 올라가며 그래프에는 <b>수직 점근선</b>이 생깁니다. cos θ = 0인 곳, 곧 θ = π/2 + <i>k</i>π에서 탄젠트는 정의되지 않습니다.</p>
      <ul class="rules">
        <li>주기는 2π가 아니라 π입니다. θ와 θ + π는 원점을 지나는 한 직선 위에 있으므로 기울기가 같습니다.</li>
        <li>영점은 sin θ = 0인 <i>k</i>π이고, 치역은 모든 실수입니다.</li>
        <li>점근선 사이의 모든 구간에서 증가하며, 사인처럼 홀함수입니다.</li>
      </ul>
      <p><b>예.</b> ${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}.</p>
      <p>탄젠트도 사인처럼 변환됩니다. ${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)}의 주기는 ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}입니다. 그러므로 ${tex.inline(String.raw`y = 2\tan(3x)`)}의 주기는 π/3이고 점근선은 <i>x</i> = π/6 + <i>k</i>π/3입니다.</p>
`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "동경이 x = 1과 만나는 곳이 tan θ",
  },
  {
    kicker: '3.9', title: "역삼각함수", sub: "값에서 다시 각으로",
    body: `
      <p class="lede">사인은 [−1, 1]의 모든 값을 무한히 많이 취하므로 이대로는 역함수가 없습니다. 각 값을 한 번씩만 취하는 한 조각을 남기면 그 조각은 되돌릴 수 있습니다.</p>
      ${rows(['', "제한한 정의역", 'inverse', "정의역", "치역"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "모든 실수", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)}(${tex.inline(String.raw`\sin^{-1}x`)}로도 씁니다)는 사인이 <i>x</i>인 [−π/2, π/2]의 각입니다. 그 그래프는 남긴 사인 조각을 <i>y</i> = <i>x</i>에 대해 대칭이동한 것입니다. 그림에서 검은 점 (θ, sin θ)마다 빨간 짝 (sin θ, θ)가 있습니다.</p>
      <p><b>예.</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>역함수는 자기 치역에서만 되돌립니다. [−1, 1]의 모든 <i>x</i>에 대해 ${tex.inline(String.raw`\sin(\arcsin x) = x`)}이지만, ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)}이며 5π/6이 아닙니다.</p>
`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "사인 조각을 대칭이동한 arcsin",
  },
  {
    kicker: '3.10', title: "삼각방정식과 부등식", sub: "성립하는 모든 각",
    body: `
      <p class="lede">sin <i>x</i> = <i>k</i> 같은 방정식은 곡선이 수준 <i>y</i> = <i>k</i>와 만나는 곳을 묻습니다. 한 주기에서는 보통 답이 둘이고, 모든 실수에서는 무한히 많습니다.</p>
      <p><b>예.</b> ${tex.inline(String.raw`2\sin x - 1 = 0`)}을 [0, 2π)에서 풉니다. 그러면 sin <i>x</i> = ${M.EQ.EX}입니다. 역함수가 답 하나인 arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))}을 주고, 원의 대칭이 다른 하나인 π − π/6을 줍니다.</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>모든 실수에서는 정수 바퀴를 더합니다. 모든 정수 <i>k</i>에 대해 ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} 또는 ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)}입니다.</p>
      <p><b>부등식</b>은 곡선이 수준보다 위에 있거나 아래에 있는 곳을 묻습니다. 두 교점 사이에서 사인은 ${M.EQ.EX}보다 크므로 [0, 2π)에서</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>그림에서는 수준이 움직입니다. 빨간 점은 sin <i>x</i> = <i>k</i>의 해이고, 파란 막대는 sin <i>x</i> ≥ <i>k</i>의 해입니다.</p>
      <p>사인에 대한 이차방정식은 보통의 이차방정식처럼 인수분해합니다. ${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)}이므로 sin <i>x</i> = 1(<i>x</i> = π/2) 또는 sin <i>x</i> = −1/2(<i>x</i> = 7π/6, 11π/6)입니다. [0, 2π)에서 해는 셋입니다.</p>
`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k와 sin x ≥ k",
  },
  {
    kicker: '3.11', title: "시컨트, 코시컨트, 코탄젠트 함수", sub: "각각의 역수",
    body: `
      <p class="lede">세 함수의 역수가 함수의 집합을 완성합니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>역수는 원래 함수가 0인 곳에서 정의되지 않고, 원래 함수가 작은 곳에서 큽니다. 그래서 시컨트는 cos θ = 0인 곳마다 수직 점근선이 있고, cos θ = ±1인 곳에서는 두 그래프가 닿습니다. |cos θ| ≤ 1이므로 |sec θ| ≥ 1입니다. 시컨트는 −1과 1 사이의 값을 엄밀하게는 결코 취하지 않습니다.</p>
      ${rows(['', "정의되지 않는 곳", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "모든 실수", 'π']])}
      <p><b>예.</b> ${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}, ${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}, ${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}. 그리고 ${tex.inline(String.raw`\sec\theta = 2`)}의 해는 cos θ = 1/2의 해와 같아서 θ = π/3 + 2π<i>k</i> 또는 5π/3 + 2π<i>k</i>입니다.</p>
      <p>코시컨트는 사인이 코사인을 옮긴 것이듯 시컨트를 π/2만큼 옮긴 것입니다. 코탄젠트는 점근선 사이의 모든 구간에서 감소하며, 탄젠트와 반대입니다.</p>
`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "삼각함수의 같은 표현들", sub: "항등식: 같은 함수를 다시 쓴 것",
    body: `
      <p class="lede"><b>항등식</b>은 양변이 정의되는 모든 입력에서 참인 등식입니다. 첫 번째는 단위원에서 곧바로 나옵니다. 점 (cos θ, sin θ)는 원점에서 거리가 1입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(첫 식을 cos² θ로 나누거나 sin² θ로 나누면 나머지 둘이 나옵니다.) 그림에서 빨간 sin² <i>x</i>와 파란 cos² <i>x</i>는 서로 자리를 바꾸지만, 쌓은 막대는 항상 1에 이릅니다.</p>
      <p><b>합의 공식</b>과 거기서 나오는 <b>배각 공식</b>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>예.</b> θ가 제2사분면에 있고 sin θ = 3/5라고 합시다. 그러면 cos² θ = 1 − 9/25 = 16/25이고 그곳에서 코사인은 음수이므로 cos θ = ${g(M.ID.c)} = −4/5입니다. 그러면 sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}이고, cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}입니다.</p>
      <p>또 sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}입니다. 항등식은 방정식을 풀 수 있는 꼴로 고쳐 쓰기도 합니다. ${tex.inline(String.raw`\cos 2x = \sin x`)}은 sin <i>x</i>에 대한 이차식 ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)}이 됩니다.</p>
`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "삼각법과 극좌표", sub: "거리와 각",
    body: `
      <p class="lede">점은 원점(<b>극</b>)에서의 거리와 그 동경의 각, 곧 <b>극좌표</b> (<i>r</i>, θ)로 나타낼 수 있습니다. 3.2의 삼각법으로 두 좌표계 사이를 오갈 수 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>극좌표에서 직교좌표로.</b> (3, ${p(M.POL.EX)})은 (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)})입니다.</p>
      <p><b>직교좌표에서 극좌표로.</b> (${M.RECT13[0]}, ${M.RECT13[1]}): <i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}이고 tan θ = −1이며, 점이 제2사분면에 있으므로 θ = ${p(M.toPolar(...M.RECT13)[1])}이지 −π/4가 아닙니다. 사분면을 항상 확인하세요.</p>
      <p>점의 이름은 여러 가지입니다. (<i>r</i>, θ + 2π<i>k</i>)는 같은 점이고, (−<i>r</i>, θ + π)도 그렇습니다. <b>음의 <i>r</i></b>은 뒤로 물러서서 θ의 반대쪽 동경 위로 간다는 뜻입니다. 그림에서 파란 점 (${M.POL.NEG}, θ)는 항상 극을 사이에 두고 빨간 점의 반대편에 있습니다.</p>
      <p><b>복소수.</b> <i>a</i> + <i>bi</i>는 복소평면의 점 (<i>a</i>, <i>b</i>)이므로 극형식 ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}도 가집니다. 예를 들어 ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}: <i>r</i> = √(1 + 3) = 2이고 θ = arctan √3 = π/3입니다.</p>
`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "점 (3, θ)와 (−2, θ)",
  },
  {
    kicker: '3.14', title: "극함수의 그래프", sub: "θ의 함수로서의 r",
    body: `
      <p class="lede">극함수 <i>r</i> = <i>f</i>(θ)는 각마다 거리를 줍니다. θ를 쓸어 가며 각 동경을 따라 <i>r</i>만큼 나가서 그리거나, 옆에 있는 θ에 대한 <i>r</i>의 보통 그래프에서 읽습니다.</p>
      <p><b>예.</b> ${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>θ = 0에서 π/2까지 <i>r</i>은 0에서 (θ = π/4에서) 3까지 커졌다가 다시 줄어듭니다. 제1사분면에 꽃잎 하나입니다. π/2에서 π까지 <i>r</i>은 음수이므로 각 점이 반대쪽 동경에 놓입니다. 두 번째 꽃잎은 제2사분면이 아니라 제4사분면에 있습니다. 0에서 2π까지 모두 네 개의 꽃잎이 생깁니다.</p>
      <p>알아 둘 곡선족은 다음과 같습니다.</p>
      <ul class="rules">
        <li><b>원</b>: <i>r</i> = <i>a</i>(극이 중심), <i>r</i> = <i>a</i> cos θ 또는 <i>a</i> sin θ(극을 지남).</li>
        <li><b>장미곡선</b>: <i>r</i> = <i>a</i> sin <i>n</i>θ 또는 <i>a</i> cos <i>n</i>θ, 꽃잎의 길이는 |<i>a</i>|이며, <i>n</i>이 홀수이면 꽃잎이 <i>n</i>개, <i>n</i>이 짝수이면 2<i>n</i>개입니다.</li>
        <li><b>달팽이곡선</b>: <i>r</i> = <i>a</i> + <i>b</i> cos θ. |<i>a</i>| &gt; |<i>b</i>|이면 보조개 또는 타원형, |<i>a</i>| = |<i>b</i>|이면 심장형, |<i>a</i>| &lt; |<i>b</i>|이면 안쪽 고리가 생깁니다(3.15).</li>
      </ul>
`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "장미곡선 r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "극함수의 변화율", sub: "극으로 향하거나, 극에서 멀어지거나",
    body: `
      <p class="lede"><i>r</i> = <i>f</i>(θ)에서 <i>r</i>의 부호와 변하는 방향은 점이 극으로 향하는지 극에서 멀어지는지를 알려 줍니다.</p>
      <ul class="rules">
        <li><i>r</i>이 양수이면서 증가하거나 음수이면서 감소하면 극에서의 거리 |<i>r</i>|는 <b>증가</b>합니다.</li>
        <li><i>r</i>이 양수이면서 감소하거나 음수이면서 증가하면 거리는 <b>감소</b>합니다.</li>
      </ul>
      <p>그림의 빨간 화살표가 이를 보여 줍니다. 거리가 늘면 바깥을, 줄면 안쪽을 가리킵니다. <i>r</i>이 상대 최댓값(양수)이나 상대 최솟값(음수)을 가지는 곳에서 점은 상대적으로 가장 먼 곳에 있습니다.</p>
      <p>[<i>a</i>, <i>b</i>]에서 <i>r</i>의 <b>평균변화율</b>은 <i>r</i>–θ 그래프 위 할선의 기울기이며, 단위는 라디안당 <i>r</i>입니다. ${tex.inline(String.raw`r = 1 + 2\cos\theta`)}에서:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>라디안당 약 ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)}입니다. [0, π/2]에서 <i>r</i>은 양수이고 감소하므로 점이 극을 향해 움직입니다. [2π/3, π]에서 <i>r</i>은 0에서 −1로 줄어 평균변화율이 −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}입니다. 음수이면서 감소하므로 점은 극에서 <i>멀어지며</i> 안쪽 고리를 그립니다.</p>
      <p>평균변화율로 값을 추정할 수도 있습니다. θ = 0 근처에서 그 구간의 <i>r</i>은 라디안당 약 −4/π만큼 변하므로 <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2입니다. (참값은 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)}입니다. 변화율이 일정하지 않기 때문입니다.)</p>
`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ: 극으로 향하거나 극에서 멀어짐",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "단위원: 원 위의 모든 점은 원점에서 거리가 1이므로 x² + y² = 1입니다. 둘레가 2π이므로 라디안으로 나타낸 각은 그 각이 잘라 내는 호입니다.", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "단위원 위 각 θ에 있는 점은 (cos θ, sin θ)입니다. 빨간 변은 그 높이 sin θ입니다.", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "사인 함수: 각이 들어가고 높이가 나옵니다. 점이 한 바퀴, 곧 2π를 돌면 그래프의 한 사이클입니다.", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "회색 선이 점의 높이를 옮겨 줍니다. 그래프 위의 빨간 점은 (θ, sin θ)에 있습니다.", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx): 단순한 사인파는 아니지만 주기적입니다. 4만큼마다 정확히 되풀이됩니다.", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "한 사이클: 길이가 4인 아무 구간에서의 그래프. 두 빨간 점은 4 떨어져 있으므로 항상 같은 높이에 있습니다.", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "주기는 모든 x에서 g(x + k) = g(x)인 가장 작은 k입니다. 여기서는 k = 4입니다. 그래프를 4만큼 밀면 자기 자신 위에 놓입니다.", facts: () => [['period', `${M.PER.P}`], ["한 주기에서의 평균변화율", '0']] },
  // 3.2
  radCircles: { text: "같은 중심 둘레의 반지름 1과 2.5인 원. 한 각이 두 원에서 반지름에 비례하는 서로 다른 길이의 호를 잘라 냅니다.", facts: () => [['radii', `1과 ${R2}`]] },
  radRay: { text: "각의 동경. 반지름 r인 원과 만나는 점 (x, y)에서 sin θ = y/r, cos θ = x/r, tan θ = y/x입니다.", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "각이 잘라 내는 호. 단위원(파랑)에서는 호의 길이가 θ이고, 반지름 2.5(빨강)에서는 2.5θ입니다. 라디안은 각을 반지름으로 잽니다. θ = s/r.", facts: s => [['θ', ang(s.rad)], ["도 단위로", `${f(M.deg(s.rad), 1)}°`], ["빨간 호", f(M.arc(R2, s.rad))]] },
  radTri: { text: "점 아래의 직각삼각형: 변 |x|와 |y|, 빗변 r. 모든 반지름에서 닮음이므로 비는 θ에만 달려 있습니다.", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "단위원. 원 위 각 θ의 점은 (cos θ, sin θ)이며, 그래서 두 값 모두 [−1, 1]에 있습니다.", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "열여섯 개의 특수각: π/6과 π/4의 배수. 좌표는 1/2, √2/2, √3/2로 이루어지고 부호는 사분면이 정합니다.", facts: () => [['count', `${M.SPECIAL.length}`], ["제1사분면에서", "π/6, π/4, π/3"]] },
  valPt: { text: "각 θ에 있는 점. 기준각, 곧 동경이 x축과 이루는 예각이 좌표의 크기를 정합니다.", facts: s => [['θ', ang(s.val)], ["기준각", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ는 점의 x(파랑), sin θ는 y(빨강)입니다. 변이 왼쪽이나 아래를 향하면 각각 음수입니다.", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x: 영점은 kπ, 최댓값 1은 π/2 + 2kπ, 최솟값 −1은 3π/2 + 2kπ에 있습니다. 홀함수: 원점 대칭.", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x: 사인 곡선을 왼쪽으로 π/2 옮긴 것. 최댓값 1은 2kπ, 영점은 π/2 + kπ에 있습니다. 짝함수: y축 대칭.", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "한 입력에서의 수직 단면: 빨간 점은 sin x, 파란 점은 cos x. 두 제곱의 합은 항상 1입니다.", facts: s => [['x', f(s.graph)], ["sin x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4, 최댓값 7, 최솟값 1, 주기 6인 사인 곡선형 함수.", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "7과 1의 한가운데인 중심선 y = 4. 그래프는 반 주기마다 변곡점에서 중심선을 지나며, 그곳이 가장 가파릅니다.", facts: () => [['midline', `y = ${M.SIN5.D}`], ["변곡점", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "진폭은 중심선에서 최댓값까지의 거리 3이고, 주기는 한 사이클의 길이 6입니다.", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "접선이 곡선을 따라 달립니다. 중심선 위에서는 곡선 위에 있고(위로 볼록), 아래에서는 곡선 아래에 있습니다(아래로 볼록).", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x, 부모 함수: 진폭 1, 주기 2π, 중심선 y = 0, 0에서 시작하는 사이클.", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "변환된 사인 곡선형 함수. a는 진폭을, b는 주기 2π/b를, h는 사이클이 시작하는 곳을, d는 중심선을 정합니다.", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "중심선 y = d와 사이클이 시작하는 점 (h, d): 중심선 위에서 올라가는 방향입니다(a > 0일 때).", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "반지름 20 m, 중심이 지상 22 m이고 8분에 한 바퀴 도는 바퀴. 탑승객의 높이는 시간에 대한 사인 곡선형 함수입니다.", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "맨 아래에서 타는 탑승객. 빨간 막대는 높이 h(t)이며 그래프로 옮겨집니다.", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8): 중심선 22, 진폭 20, 주기 8. 탑승이 최솟값에서 시작하므로 마이너스 코사인입니다.", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "모형을 정하는 점: 최솟값 하나와 최댓값 하나는 중심선과 진폭을, 최솟값 둘은 주기를 정합니다.", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "단위원과 (1, 0)에서 접하는 수직선 x = 1: 탄젠트라는 이름이 붙은 직선입니다.", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "x = 1과 만나도록 연장한 동경. 그 기울기이자 직선과 만나는 높이가 tan θ = sin θ / cos θ입니다.", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x: 주기 π, 영점 kπ, 각 가지에서 증가하며 가지마다 모든 실수를 한 번씩 취합니다.", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "cos x = 0인 곳의 수직 점근선: x = ±π/2, ±3π/2, …. 그곳에서 동경은 수직이어서 x = 1과 만나지 않습니다.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "[−π/2, π/2]로 제한한 사인(검정)은 [−1, 1]의 각 값을 정확히 한 번씩 취하므로 역함수가 있습니다. 나머지(회색)는 뺍니다.", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x: 사인이 x인 [−π/2, π/2]의 각. 남긴 사인 조각을 y = x에 대해 대칭이동한 것.", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "직선 y = x. 각 점의 좌표를 바꾸면 이 직선에 대해 대칭이동합니다. 함수를 뒤집으면 그래프에 일어나는 일이 이것입니다.", facts: () => [['line', "y = x"]] },
  iPair: { text: "사인의 점 (θ, sin θ)와 arcsin 위의 짝 (sin θ, θ)는 y = x에 대한 대칭입니다.", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "사인의 한 주기 [0, 2π]. −1과 1 사이의 수준은 그 주기에서 두 번 만납니다.", facts: () => [['period', '2π']] },
  eLevel: { text: "수준 y = k와 sin x = k의 해: [0, 2π)로 옮긴 arcsin k와 π − arcsin k.", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "sin x ≥ k의 해: 곡선이 수준 위나 수준 위에 있는 입력이며, x축 위의 파란 구간으로 나타냅니다.", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "−1과 1 사이의 y = cos x. 영점은 시컨트의 점근선이 되고, 봉우리와 골짜기에서 둘이 닿습니다.", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x. cos x가 작은 곳에서 sec x는 크며, −1과 1 사이의 값은 결코 취하지 않습니다.", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "x = π/2 + kπ의 수직 점근선: cos x = 0이어서 1/cos x가 정의되지 않습니다.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "한 입력에서의 cos x(파랑)와 그 역수 sec x(빨강). 곱은 항상 1입니다.", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x: 항상 0과 1 사이이고 주기는 π입니다. 봉우리는 π/2 + kπ에 있습니다.", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x: sin² x를 π/2만큼 옮긴 것. 한쪽이 1이면 다른 쪽은 0입니다.", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1: 모든 x에서의 합 sin² x + cos² x. 단위원 x² + y² = 1이 모습을 바꾼 것입니다.", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x(파랑) 위에 sin² x(빨강)를 쌓은 막대는 항상 정확히 1에 이릅니다.", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "점 (3, θ): 각 θ의 동경을 따라 3만큼 나간 곳. 직교좌표로는 (3 cos θ, 3 sin θ).", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "점 (−2, θ): 음의 r은 뒤로 물러서 θ의 반대쪽 동경 위로 갑니다. (2, θ + π)와 같은 점입니다.", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "극축(양의 x축)에서 반시계 방향으로 잰 각 θ. 2π를 더해도 같은 동경입니다.", facts: s => [['θ', ang(s.coord)], ["도 단위로", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ: θ가 0에서 2π까지 갈 때 한 번 그려지는, 길이 3의 꽃잎 네 개짜리 장미곡선.", facts: () => [['petals', '4'], ["가장 긴 r", `θ = π/4에서 ${M.ROSE.A}`]] },
  roseTrace: { text: "각 θ의 점과 방금 그린 부분. r이 음수이면 점은 θ의 반대쪽 동경(회색) 위에 있습니다.", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "보통 축에 나타낸 θ에 대한 r: 주기 π인 사인파. 축 위의 아치는 각각 자기 동경 위의 꽃잎이고, 아래의 골은 각각 반대쪽의 꽃잎입니다.", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ, 달팽이곡선. θ = 0에서 r = 3이고, θ = 2π/3과 4π/3에서 r = 0입니다. 그 사이에서 r은 음수이며 안쪽 고리를 그립니다.", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "점과 극에서의 거리 |r|. 빨간 화살표는 |r|가 커지면 바깥을, 줄면 안쪽을 가리킵니다.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "θ에 대한 r = 1 + 2 cos θ. 축 위에서 올라가거나 아래에서 내려가는 곳에서는 점이 극에서 멀어집니다.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "θ = 0에서 π/2까지의 할선: r이 3에서 1로 변하므로 평균변화율은 라디안당 −2/(π/2) = −4/π입니다.", facts: () => [["평균변화율", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
