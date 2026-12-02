// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "7장", title: "비선형 연립방정식", sub: "평형점, 선형화, 그리고 순환",
    body: `
      <p class="lede">진자는 ${t(String.raw`\theta'' = -\sin\theta`)}을 따릅니다(길이가 <i>g</i>와 같다고 하고, 단위는 상관없습니다). ω = θ′으로 두고 연립방정식으로 쓰면:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>사인 때문에 <b>비선형</b>이며, 초등함수로 나타낸 θ(<i>t</i>)의 공식은 없습니다. 그래도 위상 평면은 모든 것을 보여 줍니다. ${t(String.raw`\omega' = -\sin\theta`)}에 ω를 곱하고 적분하면 에너지</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>는 모든 궤적을 따라 일정하므로 궤적은 그 등위 곡선입니다. 작은 흔들림(<i>E</i> &lt; 1)은 매달려 정지한 지점 둘레의 닫힌 고리입니다. 큰 흔들림(<i>E</i> &gt; 1)은 꼭대기를 넘어 옆으로 달아나는데, 진자가 돌아가는 경우입니다. 그 사이의 파란색이 <b>분리선</b> <i>E</i> = 1이며, 겨우 꼭대기에 닿는 흔들림입니다.</p>
      <p>2 rad에서 놓은 진자가 되돌아오는 데는 ${f(M.PEND_PER)}가 걸리며, 작은 흔들림의 ${f(M.SMALL_PER)}보다 깁니다. 큰 흔들림은 더 느립니다. 이 단원에서는 풀지 않고 이런 그림을 읽습니다. 평형점(7.1), 포식자(7.2), 경쟁자(7.3), 극한 순환(7.4)입니다.</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "위상 평면 위의 진자",
  },
  {
    kicker: '7.1', title: "평형점과 선형화", sub: "고정점 확대해 보기",
    body: `
      <p class="lede">마찰을 더합니다. ${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}. 연립방정식 ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)}에는 두 변화율이 모두 0이 되는 점인 <b>평형점</b>이 ω = 0과 ${t(String.raw`\sin\theta = 0`)}에 있습니다. 매달려 아래에 있는 경우(θ = 0, 2π)와 꼭대기에서 균형을 잡은 경우(θ = π)입니다.</p>
      <p>평형점 근처에서 비선형 연립방정식은 선형 연립방정식처럼 행동합니다. 각 변화율을 접평면, 즉 1차 테일러 항으로 바꿉니다. 편도함수로 이루어진 행렬이 <b>야코비 행렬</b>입니다.</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>(0, 0)에서: ${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}, ${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}. <b>나선 싱크</b>입니다. 흔들림이 사라집니다.</li>
        <li>(π, 0)에서: ${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}, ${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}. <b>안장점</b>입니다. 꼭대기에서 균형을 잡고 있다가 떨어집니다.</li>
      </ul>
      <p>고윳값의 실수부가 0이 아니면 선형 유형이 그대로 이어집니다(하트만–그로브만). 중심은 그렇지 않은데, 작은 비선형 항이 이를 느린 나선으로 바꿀 수 있기 때문입니다. 붉은 진자는 꼭대기를 한 번 넘어 돌고, 한 바퀴 뒤 2π에 가라앉습니다.</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "감쇠 진자",
  },
  {
    kicker: '7.2', title: "포식자와 피식자", sub: "로트카–볼테라 방정식",
    body: `
      <p class="lede">피식자 <i>x</i>는 혼자 있으면 늘어나고, 포식자 <i>y</i>는 혼자 있으면 사라집니다. <i>xy</i>에 비례하는 비율의 만남은 포식자를 먹이고 피식자를 줄입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>평형점은 안장점인 (0, 0)과 (${M.LV_EQ.join(', ')})이며, 후자에서는 각 개체군이 상대를 일정하게 유지합니다. 거기서 야코비 행렬은 ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}, ${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}입니다. 중심이며, 선형화만으로는 믿을 수 없습니다.</p>
      <p>방정식을 나누고 변수를 분리하면 해결됩니다. 다음 양은</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>모든 해에서 일정하므로 궤도는 그 닫힌 등위 곡선입니다. 개체군은 영원히 순환합니다. 피식자가 늘고, 포식자가 따라 늘고, 피식자가 급감하고, 포식자가 굶습니다. 오른쪽에서는 피식자(파란색)가 먼저 정점에 이르고 포식자(붉은색)가 그 뒤를 따릅니다.</p>
      <p>(3, 4.5)에서 출발하는 붉은 궤도는 한 바퀴 도는 데 ${f(M.LV_PER)}가 걸리고, 작은 궤도는 ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}가 걸립니다. 어느 주기에서나 평균을 내면 개체군은 평형점 (3, 2)와 같습니다.</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "포식자와 피식자",
  },
  {
    kicker: '7.3', title: "경쟁하는 종", sub: "공존 또는 배제",
    body: `
      <p class="lede">같은 먹이를 먹는 두 종이 각각 로지스틱 증가를 하며 서로를 밀어냅니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>두 변화율을 모두 0으로 두면 평형점 네 개가 나옵니다. 그 야코비 행렬은 다음과 같습니다.</p>
      <ul>
        <li>(0, 0): λ = 1, 0.75이며 소스입니다. 작은 개체군은 늘어납니다.</li>
        <li>(1, 0)과 (0, 0.75): 안장점입니다(λ = −1, 0.25와 0.25, −0.75). 어느 종이든 혼자 있으면 다른 종이 침입할 수 있습니다.</li>
        <li>(0.5, 0.5): λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)}이며 <b>안정 노드</b>입니다.</li>
      </ul>
      <p>두 종이 모두 있는 모든 궤적은 (0.5, 0.5)에서 끝납니다. 두 종이 <b>공존</b>합니다. 붉은 궤적은 <i>x</i>가 환경 수용력 근처이고 <i>y</i>가 조금 있는 상태에서 시작합니다. <i>y</i>가 침입하여 둘이 함께 안정됩니다.</p>
      <p>결과는 각 종이 상대를 얼마나 세게 압박하는지에 달려 있습니다. 여기서는 어느 종이든 자신의 환경 수용력에서도 상대가 침입할 여지가 남아 있어(한 종만 있는 점은 둘 다 안장점) 공존합니다. 경쟁이 더 강하면 그 점들이 안정해지고 가운데 점이 안장점이 되어, 한 종이 이기는데 어느 쪽인지는 출발점에 달려 있습니다. 이것이 <b>경쟁 배제</b>입니다.</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "두 종이 함께 안정된다",
  },
  {
    kicker: '7.4', title: "극한 순환", sub: "고립된 닫힌 궤도",
    body: `
      <p class="lede">처음에는 진공관 회로의 모형이었던 판데르폴 진동자는 부호가 바뀌는 감쇠를 가집니다.</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>|<i>x</i>| &lt; 1에서는 감쇠가 음수여서 에너지를 넣어 주고, |<i>x</i>| &gt; 1에서는 양수여서 에너지를 빼앗습니다. 유일한 평형점인 원점에서는 ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)}이고 ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}입니다. 나선 소스입니다.</p>
      <p>작은 진동은 커지고 큰 진동은 줄어들어서, 둘 다 그 사이의 닫힌 궤도 하나, 파란색 <b>극한 순환</b>에 다가갑니다. 중심의 궤도와 달리 이 궤도는 고립되어 있습니다. 가까운 궤적은 안쪽에서도 바깥쪽에서도 나선을 그리며 이 궤도로 다가갑니다. 출발점과 상관없이 <i>x</i>는 ±${f(M.VDP_AMP)} 사이를 주기 ${f(M.VDP_PER)}로 흔들립니다.</p>
      <p><b>푸앵카레–벤딕슨 정리</b>는 평면에서 새로운 것은 이것뿐이라고 말합니다. 평형점에서 떨어져 있는 유계 궤적은 닫힌 궤도에 다가가야 합니다. 3차원에서는 혼돈을 비롯해 더 많은 것이 들어설 여지가 있습니다.</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "판데르폴 극한 순환",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "각 상태 (θ, ω)에서 움직이는 방향: (ω, −sin θ).", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "궤적은 에너지 ω²/2 − cos θ의 등위 곡선입니다. 에너지 1 아래에서는 닫힌 고리, 위에서는 계속 이어지는 곡선입니다.", facts: () => [["그려진 에너지", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "에너지가 정확히 1: ω = ±2cos(θ/2). 꼭대기에 닿는 데 끝없이 걸립니다.", facts: () => [["꼭대기", "θ = ±π"]] },
  pendEq: { text: "매달려 아래에 있을 때, θ = 0, ±2π: 중심. 꼭대기에서 균형을 잡을 때, θ = ±π: 안장점.", facts: () => [['stable', 'hanging'], ['unstable', "위쪽"]] },
  pendRun: { text: "2 rad에서 정지 상태로 놓았을 때: 에너지 −cos 2, 닫힌 고리 하나.", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "붉은 점과 함께 흔들리는 진자 자체입니다.", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "감쇠가 있는 방향장: 마찰이 모든 화살표를 ω = 0 쪽으로 기울입니다.", facts: () => [['damping', '0.5']] },
  dFamily: { text: "모든 궤적이 매달린 정지 상태로 나선을 그리며 들어가고, 일부는 꼭대기를 넘어 돈 뒤에 그렇게 됩니다.", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "(0, 0)과 (2π, 0)에서는 나선 싱크, (π, 0)에서는 안장점입니다.", facts: () => [["0에서의 λ", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["π에서의 λ", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "(0.8, 2.8)에서: 꼭대기를 한 번 넘은 뒤 2π에 가라앉습니다.", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "포식자가 2보다 적으면 피식자가 늘고, 피식자가 3보다 많으면 포식자가 늘어납니다.", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "(3, 2) 둘레의 닫힌 궤도이며, V = 0.25x − 0.75 ln x + 0.5y − ln y의 등위 곡선입니다.", facts: () => [["작은 궤도의 주기", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2): 중심이며 두 개체군이 일정합니다. (0, 0): 안장점.", facts: () => [["(3, 2)에서의 λ", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "(3, 4.5)에서 출발한 한 주기: V는 한 바퀴 내내 같습니다.", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "시간에 대한 같은 주기: 피식자(파란색)가 먼저 오르내리고 포식자(붉은색)가 따릅니다.", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "경쟁하는 두 종의 방향장입니다.", facts: () => [['equilibria', '4']] },
  cFamily: { text: "두 종이 모두 있으면 모든 궤적이 (0.5, 0.5)에서 끝납니다.", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0)은 소스, (1, 0)과 (0, 0.75)는 안장점(빈 점), (0.5, 0.5)는 안정 노드(채운 점)입니다.", facts: () => [["(0.5, 0.5)에서의 λ", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "(1.3, 0.05)에서: y가 침입하고 둘 다 (0.5, 0.5)에 가라앉습니다.", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "판데르폴 방향장: x′ = y, y′ = (1 − x²)y − x.", facts: () => [["0에서의 λ", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "극한 순환: 양쪽에서 다가가는 하나의 닫힌 궤도입니다.", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "불안정한 원점 근처 (0.1, 0)에서: 나선을 그리며 바깥으로 나가 순환에 다가갑니다.", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "바깥쪽 (−0.5, 3.4)에서: 감겨 들어와 순환에 다가갑니다.", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
