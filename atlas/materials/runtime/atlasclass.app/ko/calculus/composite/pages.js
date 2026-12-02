// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "3장", title: "합성함수, 음함수, 역함수", sub: "연쇄법칙과 그 관련 법칙들",
    body: `
      <p class="lede">대부분의 함수는 한 함수를 다른 함수에 넣어 만들어집니다. 그 도함수는 하나의 규칙에서 나옵니다. 변화율은 사슬을 따라 곱해집니다.</p>
      <p>큰 기어를 한 바퀴 돌리면 가운데 축의 작은 기어는 ${M.DU_DX}바퀴 돌고, 그 축은 마지막 기어를 자신이 한 바퀴 돌 때마다 ${M.DY_DU}바퀴 돌립니다. 따라서 마지막 기어는 첫 기어보다 ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX}배 빠르게 돕니다.</p>
      <p>이것이 <b>연쇄법칙</b>입니다. 이 단원의 나머지에서는 이 법칙으로 함수가 아닌 곡선을 미분하고(<b>음함수 미분</b>), 공식 없이 <b>역함수</b>의 기울기를 구하고, 도함수의 도함수를 구합니다.</p>
    `,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "기어 열: 비율이 곱해진다",
  },
  {
    kicker: '3.1', title: "연쇄법칙", sub: "변화율은 곱해진다",
    body: `
      <p class="lede"><i>y</i>가 <i>u</i>에 의존하고 <i>u</i>가 <i>x</i>에 의존하면, <i>y</i>가 <i>x</i>에 대해 변하는 비율은 두 변화율의 곱입니다.</p>
      <p>톱니 수를 세어 보세요. <i>x</i> 기어의 ${G.Nx}개 톱니가 ${G.Nu}개 톱니의 피니언에서 ${G.Nx}개의 톱니를 밀므로 <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}입니다. <i>u</i> 축의 ${G.Nu2}개 톱니 기어는 ${G.Ny}개 톱니의 <i>y</i> 기어를 돌립니다. <i>dy</i>/<i>du</i> = ${M.DY_DU}입니다.</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>함수 표기로, <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>))일 때:</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>바깥 함수의 도함수를 <b>안쪽 함수의 값에서 계산한 것</b>에 안쪽 함수의 도함수를 곱합니다. 예를 들어 ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}입니다.</p>
      <p>기어는 일정한 비율로 돌지만 대부분의 사슬은 그렇지 않습니다. 그래도 규칙은 매 순간 성립하며, 각 변화율은 그 순간 사슬이 있는 곳에서 구합니다.</p>
    `,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "그래프에서 본 연쇄법칙", sub: "두 기울기로 하나의 기울기를",
    body: `
      <p class="lede"><i>h</i>(<i>x</i>) = sin(<i>x</i>²)에서 안쪽 함수는 <i>u</i> = <i>x</i>²이고 바깥 함수는 sin <i>u</i>입니다. 빨간 점이 세 그래프를 동시에 따라 움직입니다.</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p><i>x</i> = ${M.X0}에서:</p>
      <table class="data">
        <tr><td>안쪽, <i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>바깥, <i>u</i> = ${U0}에서</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>합성함수</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>피해야 할 두 가지 실수: <i>f</i>′은 <i>x</i>가 아니라 <i>g</i>(<i>x</i>)에서 구해야 합니다. 그리고 2<i>x</i>를 곱하는 것을 잊으면 오른쪽 그래프가 아니라 가운데 그래프의 기울기인 cos(<i>x</i>²)이 나옵니다.</p>
      <p><i>x</i>² = π/2인 곳에서 가운데 그래프가 평평하므로 오른쪽 그래프도 평평합니다. <i>h</i>는 <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)}에서 최대입니다.</p>
    `,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sin u, y = sin(x²)",
  },
  {
    kicker: '3.3', title: "음함수 미분", sub: "y를 풀지 않고 기울기 구하기",
    body: `      <p class="lede">원 <i>x</i>² + <i>y</i>² = ${M.R * M.R}은 하나의 함수의 그래프가 아니지만, 모든 점에서 접선을 가집니다. 양변을 <i>x</i>에 대해 미분하되, <i>y</i>를 <i>x</i>의 함수로 보세요.</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p><i>y</i>²을 미분하면 2<i>y</i> · <i>dy</i>/<i>dx</i>가 됩니다. <i>y</i>를 안쪽 함수로 본 연쇄법칙입니다. 그런 다음 <i>dy</i>/<i>dx</i>에 대해 풉니다.</p>
      <p>(${M.P0[0]}, ${M.P0[1]})에서 기울기는 −${M.P0[0]}/${M.P0[1]} = ${f(CS0)}이고, 접선의 방정식은</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>그 점으로 향하는 반지름의 기울기는 ${M.P0[1]}/${M.P0[0]}입니다. 기하학에서 알려 주듯이 접선은 반지름에 수직입니다. <i>y</i> = 0인 (±${M.R}, 0)에서는 식의 분모가 0이 됩니다. 그곳의 접선은 수직입니다.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "식으로 풀 수 없는 곡선", sub: "데카르트의 잎 모양 곡선",
    body: `      <p class="lede">곡선 <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i>는 스스로 고리를 이룹니다. <i>y</i>에 대해 푸는 것은 가망이 없지만, 음함수 미분은 간단합니다.</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>6<i>xy</i>에 곱의 미분법을 쓰면 항이 두 개 나옵니다. <i>y</i>′ 항을 한쪽으로 모으고 묶습니다.</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>(${M.FOL_P[0]}, ${M.FOL_P[1]})는 27 + 27 = 54이므로 곡선 위의 점입니다. <i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)}이므로 접선은 <i>y</i> = −<i>x</i> + 6입니다.</p>
      <p>접선이 <b>수평</b>인 곳은 분자가 0이고 분모는 0이 아닌 곳, 즉 2<i>y</i> = <i>x</i>²이며 점 (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])})입니다. <b>수직</b>인 곳은 분모가 0인 (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])})입니다. 원점에서는 둘 다 0이고 곡선이 스스로 교차합니다.</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "역함수의 도함수", sub: "증가량과 진행량이 서로 바뀐다",
    body: `      <p class="lede"><i>f</i>⁻¹의 그래프는 <i>f</i>의 그래프를 직선 <i>y</i> = <i>x</i>에 대해 대칭이동한 것입니다. 대칭이동하면 증가량과 이동 거리가 서로 바뀌므로, 기울기는 역수가 됩니다.</p>
      <p><i>f</i>(<i>a</i>) = <i>b</i>이면</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p><i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>에 대해 <i>f</i>⁻¹의 식 없이 (<i>f</i>⁻¹)′(${M.IB})을 구해 봅시다.</p>
      <table class="data">
        <tr><td>1. <i>f</i>(<i>a</i>) = ${M.IB}인 <i>a</i>는?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. 그 점에서 <i>f</i>의 기울기</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. 역수를 취한다</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>흔한 함정은 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}로 계산하는 것입니다. <i>f</i>′은 ${M.IA}에서 구해야 합니다. 그 점이 (${M.IB}, ${M.IA})으로 대칭이동되기 때문입니다. <i>f</i>′(<i>a</i>) = 0인 곳에서 <i>f</i>⁻¹은 수직 접선을 가집니다.</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x, y = x에 대해 대칭이동",
  },
  {
    kicker: '3.6', title: "역삼각함수", sub: "삼각형에서 얻는 기울기",
    body: `      <p class="lede"><i>y</i> = arcsin <i>x</i>라 하면 sin <i>y</i> = <i>x</i>이고 −π/2 ≤ <i>y</i> ≤ π/2입니다. 음함수 미분을 하면 cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1입니다.</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>직각삼각형을 쓰면 cos <i>y</i>를 다시 <i>x</i>로 나타낼 수 있습니다. 빗변은 1, 높이는 <i>x</i>, 밑변은 √(1 − <i>x</i>²)이며, |<i>y</i>| ≤ π/2이므로 양수입니다. 같은 과정으로 나머지도 구할 수 있습니다.</p>
      <table class="data">
        <tr><th>함수</th><th>도함수</th><th><i>x</i> = ${M.TX}일 때</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>안쪽 함수가 있으면 연쇄법칙을 더합니다. ${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}.</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x와 arctan x",
  },
  {
    kicker: '3.7', title: "풀이 방법 선택하기", sub: "가장 바깥쪽 연산을 읽어라",
    body: `      <p class="lede">미분하기 전에, 함수의 값을 계산할 때 <b>마지막</b> 연산이 무엇인지 생각해 보세요. 그것이 가장 먼저 쓸 법칙을 알려 줍니다.</p>
      <table class="data">
        <tr><th>함수의 꼴</th><th>쓸 법칙</th></tr>
        <tr><td>곱 <i>uv</i></td><td>곱의 미분법</td></tr>
        <tr><td>몫 <i>u</i>/<i>v</i></td><td>몫의 미분법</td></tr>
        <tr><td>함수의 함수</td><td>연쇄법칙</td></tr>
      </table>
      <p>두 가지 방법이 모두 통하는 경우도 많습니다. <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1)은 몫의 미분법으로 풀 수도 있고, <i>x</i>(<i>x</i>² + 1)<sup>−1</sup>에 곱의 미분법을 쓸 수도 있습니다.</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>둘 다 (1 − <i>x</i>²)/(<i>x</i>² + 1)²으로 정리되므로 <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}입니다. 파란색 <i>q</i>′은 빨간 접선의 기울기입니다. ±1에서 0이며, 그곳에서 <i>q</i>가 방향을 바꿉니다.</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "고계도함수", sub: "도함수의 도함수",
    body: `      <p class="lede">도함수 <i>f</i>′도 자신의 도함수를 가집니다. <i>f</i>″, 곧 <b>이계도함수</b>이며 <i>d</i>²<i>y</i>/<i>dx</i>²로도 씁니다. 기울기가 얼마나 빠르게 변하는지를 나타냅니다.</p>
      <p><i>f</i>(<i>x</i>) = sin 2<i>x</i>에서는 매 단계가 연쇄법칙이어서 인수 ${M.W}가 하나씩 더 나옵니다.</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>따라서 <i>f</i>″ = −4<i>f</i>이고, 이 패턴은 네 단계마다 반복됩니다. 2<i>x</i> = π/6인 <i>x</i> = π/12에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>각 판에서 접선의 기울기는 다음 판의 높이입니다.</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x와 두 번의 미분",
  },
  {
    kicker: '3.9', title: "음함수의 이계도함수", sub: "기울기를 다시 미분하기",
    body: `      <p class="lede">원에서 <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>입니다. 이것을 몫의 미분법으로 미분하되, <i>y</i>가 <i>x</i>에 의존함을 기억하세요.</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p><i>y</i>′ = −<i>x</i>/<i>y</i>를 대입하고, 분자와 분모에 <i>y</i>를 곱한 뒤 <i>x</i>² + <i>y</i>² = ${M.R * M.R}을 쓰세요.</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>(${M.P0[0]}, ${M.P0[1]})에서 <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}입니다. 음수이므로 위로 오목이 아니라 아래로 오목(위로 볼록)입니다.</p>
      <p>부호는 <i>y</i>에만 달려 있습니다. 위쪽 절반(빨강)은 위로 볼록, 아래쪽 절반(파랑)은 아래로 볼록입니다. 검은 포물선은 그 점에서 함숫값, 기울기, 이계도함수가 같아 원에 딱 붙습니다. 옆쪽에서 <i>y</i> → 0이면 <i>y</i>″이 한없이 커지고 포물선은 좁아집니다.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "x² + y² = 25의 오목성",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `입력입니다. 톱니가 ${G.Nx}개이고, 한 바퀴 돌 때마다 다음 기어와 맞물리는 지점을 지나 톱니 ${G.Nx}개를 밀어냅니다.`,
    facts: s => [["x의 지금까지 회전수", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `기어 두 개가 한 축에 있어 함께 돕니다. 톱니 ${G.Nu}개의 피니언은 x 기어보다 ${G.Nx}/${G.Nu} = ${M.DU_DX}배 빠르게 구동되고, 톱니 ${G.Nu2}개의 기어가 이를 전달합니다.`,
    facts: s => [["u의 지금까지 회전수", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `출력입니다. u 축이 한 바퀴 돌 때마다 톱니 ${G.Ny}개 중 ${G.Nu2}개를 밀어냅니다. ${M.DY_DU}바퀴입니다. x 기어와 비교하면 ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}입니다.`,
    facts: s => [["y의 지금까지 회전수", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "안쪽 함수 u = x²입니다. 접선의 기울기 g′(x) = 2x는 x가 움직일 때 u가 얼마나 빨리 변하는지를 나타냅니다.",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "바깥 함수 y = sin u입니다. 기울기는 x가 아니라 u = g(x)에서 읽습니다. 여기서 점은 현재의 u 값에 놓여 있습니다.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "합성함수 h(x) = sin(x²)입니다. 기울기는 나머지 두 기울기의 곱입니다. 바깥 함수의 u에서의 기울기에 안쪽 함수의 x에서의 기울기를 곱합니다.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}: 모든 점이 원점에서 ${M.R}만큼 떨어져 있습니다. 수직선 판정을 통과하지 못하므로 y = ±√(25 − x²)의 두 함수이지만, 음함수 미분은 둘을 한꺼번에 처리합니다.`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "d²y/dx² = −25/y³의 부호는 y의 부호와 반대입니다. 위쪽에서는 음수(위로 볼록), 아래쪽에서는 양수(아래로 볼록)입니다.",
    facts: s => { const [, y] = circ(s); return [["현재의 y", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "점이 원을 따라 돕니다. 접선의 기울기는 −x/y이며, 이는 반지름의 기울기 y/x의 음의 역수입니다. 접선은 반지름에 수직입니다.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["반지름의 기울기 y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "그 점에서 원과 함숫값, 기울기, 이계도함수가 같은 포물선입니다. y″이 큰 곳에서는 포물선이 좁아지며, 옆쪽에서는 원을 따라가지 못합니다.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy. 제1사분면의 고리와 직선 x + y = −2에 가까워지는 두 팔이 있습니다. 수직선 판정도 안 되고 깔끔한 y = … 꼴도 없지만, 음함수로 구한 기울기는 원점을 제외한 모든 곳에서 통합니다.`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "수평 접선: 기울기의 분자 2y − x²이 0입니다. 수직 접선: 분모 y² − 2x가 0입니다. 둘 다 곡선 위의 점이어야 합니다.",
    facts: () => [["수평인 점:", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["수직인 점:", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "점이 고리를 따라 돕니다. 접선의 기울기는 그 점의 x, y를 음함수 공식에 넣어 얻으며, y = … 꼴의 식은 필요 없었습니다.",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x는 항상 증가하므로(f′ = 3x² + 1 > 0) 역함수가 있습니다. (${M.IA}, ${M.IB})에서 접선의 기울기는 ${M.invp(M.IA)}입니다.`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `역함수입니다. (${M.IB}, ${M.IA})을 지나며, 그 점에서 접선의 기울기는 1/${M.invp(M.IA)}입니다.`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "y = x에 대한 대칭이동은 모든 점 (x, y)를 (y, x)로 보냅니다. 이 직선을 축으로 종이 밖으로 나갔다 돌아오는 반 바퀴 회전이 정확히 그렇게 합니다.",
    facts: () => [["(a, b)는 다음으로 이동:", "(b, a)"], ["기울기 m은 다음으로 바뀜:", '1/m']] },
  flip: { text: `기울기 삼각형(이동 거리 ${f(run)}, 증가량 ${f(rise)})이 있는 f의 복사본이 y = x를 축으로 돌아 f⁻¹ 위에 놓입니다. 이동 거리가 증가량이 되어, 기울기 ${M.invp(M.IA)}는 1/${M.invp(M.IA)}이 됩니다.`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["이전: 증가량/진행량", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["이후: 증가량/진행량", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x는 [−1, 1]에서 정의되고 값은 [−π/2, π/2]에 있습니다. 기울기는 1보다 작아지지 않으며, 접선이 수직인 양 끝에서는 한없이 커집니다.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x는 모든 x에서 정의되고 값은 −π/2와 π/2 사이에 있습니다. 기울기 1/(1 + x²)은 x = 0에서 가장 큰 값 1을 가집니다.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "각 y에 대해 sin y = x입니다. 높이 x, 빗변 1입니다. 피타고라스 정리로 나머지 변을 구하면 cos y = √(1 − x²)이고, dy/dx = 1/cos y입니다.",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["높이 = x", f(x, 3)], ["밑변 = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1)은 몫의 꼴입니다. 몫의 미분법과 (x² + 1)⁻¹을 이용한 곱의 미분법은 같은 도함수를 줍니다.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["접선의 기울기", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)². 각 x에서의 높이는 그 점에서 q의 기울기와 같습니다. −1과 1 사이에서는 q가 증가하므로 양수입니다.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q는", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x. 접선의 기울기는 가운데 판의 높이입니다.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x: 연쇄법칙으로 2가 나옵니다. 그 기울기는 뒤쪽 판의 높이입니다.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["기울기 = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x): f가 양수인 곳에서는 기울기가 감소하고(위로 볼록), f가 음수이면 그 반대입니다.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
