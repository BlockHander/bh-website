// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "5장", title: "반응 속도론", sub: "얼마나 빠르게, 어떤 경로로",
    body: `
      <p class="lede">열역학은 반응이 일어날 수 있는지를 알려 줍니다. 반응 속도론은 반응이 얼마나 빠른지, 그리고 어떤 단계를 거치는지를 알려 줍니다.</p>
      <p>상자 속에서 ${N2O5} 분자(검정)가 분해됩니다: 2 ${N2O5} → 4 ${NO2} + ${O2}. 하나가 분해될 때마다 ${NO2} 두 개(파랑)와 ${O2}의 절반(회색)이 생깁니다. 그래프는 이 과정에서 농도가 변하는 모습을 따라갑니다.</p>
      <p>반응은 처음에 가장 빠르고 ${N2O5}가 줄어들수록 느려집니다. 절반이 사라지는 데 ${D.half} s가 걸리고, 남은 것의 절반이 사라지는 데 다시 ${D.half} s가 걸립니다.</p>
      <p>이 단원에서는 속도를 측정하고, 속도와 농도를 연결하는 <b>속도 법칙</b>을 찾고, 시간에 따른 농도를 추적합니다. 그 뒤 내부를 들여다봅니다. 분자의 충돌, 넘어야 할 에너지 장벽, 반응이 거치는 단계의 순서, 그리고 촉매가 더 빠른 경로를 여는 방법입니다.</p>
    `,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "N₂O₅의 분해",
  },
  {
    kicker: '5.1', title: "반응 속도", sub: "단위 시간당 농도 변화",
    body: `
      <p class="lede">반응의 <b>속도</b>는 반응물의 농도가 줄어드는 속도, 또는 생성물의 농도가 늘어나는 속도로, 단위는 M/s입니다.</p>
      <p>계수가 속도들의 비를 결정합니다. 2 ${N2O5} → 4 ${NO2} + ${O2}에서 ${NO2}는 ${N2O5}가 소모되는 속도의 2배로 생성되고, ${O2}는 절반의 속도로 생성됩니다. 각각을 계수로 나누면 모두 같아지는데, 이것이 <b>반응 속도</b>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>평균 속도.</b> 0에서 ${tA} s까지, Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s입니다. 따라서 ${N2O5}는 ${sci(-M.AVG)} M/s로 소모되고, ${NO2}는 ${sci(-2 * M.AVG)} M/s로, ${O2}는 ${sci(-M.AVG / 2)} M/s로 생성됩니다.</p>
      <p><b>순간 속도.</b> 빨간 접선의 기울기입니다. <i>t</i> = ${D.at} s에서 ${N2O5}는 ${sci(RAT)} M/s로 소모되며, 이는 평균보다 작습니다. ${N2O5}가 소모될수록 속도가 줄어들기 때문입니다.</p>
      <p>속도는 반응물의 농도, 온도, 고체 반응물의 표면적, 촉매에 따라 달라집니다. 농도를 따라 변하는 성질(흡광도로 본 색, 기체의 압력, 전도도)이면 무엇이든 속도를 측정하는 데 쓸 수 있습니다.</p>
    `,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "반응 속도는 기울기이다",
  },
  {
    kicker: '5.2', title: "속도 법칙", sub: "실험으로, 초기 속도법으로 구한다",
    body: `
      <p class="lede"><b>속도 법칙</b>은 반응물 농도로 속도를 나타냅니다: 속도 = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>.</p>
      <p><i>m</i>과 <i>n</i>은 각 반응물에 대한 <b>차수</b>이고, 이들의 합이 전체 차수입니다. <i>k</i>는 <b>속도 상수</b>로, 한 온도에서는 일정하고 온도가 높을수록 큽니다. 차수는 실험으로 측정해야 하며, 전체 반응식에서는 계수와 같지 않을 수 있습니다.</p>
      <p><b>초기 속도법.</b> 2 NO + ${O2} → 2 ${NO2}에서 속도 = −Δ[${O2}]/Δ<i>t</i>이며, 반응 맨 처음(<i>t</i> = 0에서의 접선)에 측정합니다:</p>
      <table class="data">
        <tr><th>실험</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>초기 속도 (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>실험 1 → 2: [NO]는 2배가 되고 [${O2}]는 그대로이며, 속도는 ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>배가 됩니다. 따라서 이 반응은 NO에 대해 2차입니다. 실험 1 → 3: [${O2}]가 2배가 되면 속도도 2배가 되므로 ${O2}에 대해 1차입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p><i>k</i>의 단위는 속도가 M/s가 되도록 정해집니다. 단위로 전체 차수를 알 수 있습니다. 0차는 M/s, 1차는 s<sup>−1</sup>, 2차는 M<sup>−1</sup> s<sup>−1</sup>, 3차는 M<sup>−2</sup> s<sup>−1</sup>입니다. 그림의 막대는 각 실험의 현재 속도를 보여 주며, 반응물이 소모됨에 따라 모두 줄어듭니다.</p>
    `,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "세 번의 실험, 세 개의 초기 속도",
  },
  {
    kicker: '5.3', title: "시간에 따른 농도", sub: "적분 속도식, 반감기, 직선 판별법",
    body: `
      <p class="lede">각 단순한 차수는 [A]를 시간의 함수로 나타냅니다. 데이터를 그리는 방법 중 하나는 직선이 되고, 그것이 차수를 알려 줍니다.</p>
      <table class="data">
        <tr><th></th><th>0차</th><th>1차</th><th>2차</th></tr>
        <tr><td>속도</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td><i>t</i>에서의 [A]</td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>직선이 되는 그래프</td><td>[A] 대 <i>t</i></td><td>ln[A] 대 <i>t</i></td><td>1/[A] 대 <i>t</i></td></tr>
        <tr><td>기울기</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>5.1의 ${N2O5} 데이터를 세 가지 방법으로 그렸습니다. ln[A] 대 <i>t</i>만 직선이므로 이 분해는 1차이고, 기울기는 −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>입니다.</p>
      <p><b>반감기.</b> 1차 반응에서 절반이 되는 데 걸리는 시간은 어느 농도에서나 같습니다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s는 반감기 ${D.tmax / D.half}회에 해당하므로 ${D.A0.toFixed(3)} M은 ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M이 됩니다. 방사성 붕괴도 1차입니다. 0차와 2차에서는 [A]가 줄어듦에 따라 반감기가 변합니다.</p>
      <p><b>예시.</b> ${D.later} s 후 [${N2O5}]: ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}이므로 [A] = ${LATER.toFixed(4)} M입니다.</p>
    `,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "어느 그래프가 직선일까?",
  },
  {
    kicker: '5.4', title: "기본 반응", sub: "충돌 한 번, 직접 쓸 수 있는 속도 법칙 하나",
    body: `      <p class="lede"><b>소단계 반응</b>(기본 반응)은 분자 하나가 분해되거나 두 분자가 충돌하는 단일 분자 수준의 사건입니다. 속도 법칙은 반응식에서 바로 나옵니다.</p>
      <p>두 분자는 서로 만나야만 반응할 수 있고, 초당 A–B 만남의 횟수는 [A] × [B]에 비례합니다. 그림에서 A–B 쌍은 모두 선으로 나타나며, 두 입자가 가까우면 빨간색입니다. A를 두 배로 하면 쌍의 수가 ${M.PAIRS.left[0] * M.PAIRS.left[1]}에서 ${M.PAIRS.right[0] * M.PAIRS.right[1]}로 두 배가 되고, 만남도 평균적으로 두 배가 됩니다.</p>
      <table class="data">
        <tr><th>소단계 반응</th><th>분자도</th><th>속도 법칙</th></tr>
        <tr><td>A → 생성물</td><td>단분자</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → 생성물</td><td>이분자</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → 생성물</td><td>이분자</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → 생성물</td><td>삼분자</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>소단계 반응에서만 지수가 계수와 같습니다. 세 입자가 동시에 만나는 일은 드물기 때문에 삼분자 단계는 드뭅니다. 네 입자가 만나는 단계는 알려져 있지 않습니다.</p>
      <p>단분자 단계에는 상대가 필요 없습니다. 각 분자가 매초 반응할 확률은 같으므로, 반응하는 분자의 수는 남아 있는 분자의 수에 비례합니다. 그래서 5.1의 ${N2O5} 상자는 1차로 감소합니다.</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "A–B 쌍은 모두 충돌할 수 있다",
  },
  {
    kicker: '5.5', title: "충돌 모형", sub: "충분히 세게, 알맞은 방향으로",
    body: `      <p class="lede">충돌이 생성물을 만들려면 분자들이 알맞은 <b>방향</b>으로 만나고, 둘 사이에 적어도 <b>활성화 에너지</b> <i>E</i><sub>a</sub> 이상의 에너지가 있어야 합니다.</p>
      <p>NO + O<sub>3</sub> → ${NO2} + ${O2}에서는 NO의 N이 오존의 끝에 있는 O와 부딪혀야 합니다. 그림은 세 번 시도합니다. O 끝이 먼저 오면 튕겨 나갑니다. N 끝이 먼저 오지만 느리면 튕겨 나갑니다. N 끝이 먼저 오고 빠르면 O 하나가 옮겨 갑니다. 기체에서 대부분의 충돌은 실패합니다.</p>
      <p><b>에너지는 퍼져 있습니다.</b> 어떤 온도에서든 분자들의 운동 에너지는 범위를 이루며, 이를 <b>맥스웰–볼츠만 분포</b>(아래)라고 합니다. <i>E</i><sub>a</sub> 이상인 꼬리 부분(빨간색)만 반응할 수 있습니다.</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th><i>E</i> ≥ ${M.MB.Ea} kJ/mol인 분자의 비율</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>온도를 높이면 곡선이 납작해지며 오른쪽으로 이동하고, 곡선 아래 넓이는 1로 그대로입니다. ${M.MB.T2 - M.MB.T1} K 상승하면 여기서는 장벽을 넘는 분자가 ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)}배가 됩니다. 온도가 조금만 변해도 속도는 크게 달라질 수 있습니다. 충돌도 더 자주 일어나지만 그 효과는 훨씬 작습니다.</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "배향과 에너지 꼬리",
  },
  {
    kicker: '5.6', title: "반응 에너지 도표", sub: "장벽을 넘어 생성물로 내려간다",
    body: `      <p class="lede"><b>에너지 프로파일</b>은 반응물이 생성물로 바뀌는 동안 반응하는 분자들의 에너지를 그래프로 나타낸 것입니다.</p>
      <p>꼭대기에는 <b>전이 상태</b>(또는 활성화 복합체, ‡)가 있습니다. 결합이 반쯤 끊어지고 반쯤 만들어진 상태입니다. 진동 한 번보다 짧게 존재하며 따로 분리할 수 없습니다.</p>
      <p>반응물에서 꼭대기까지 올라가는 높이가 <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol입니다. 반응물에서 생성물까지 내려가는 폭은 Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol로, 이 반응은 발열 반응입니다. 역반응은 ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol을 올라가야 합니다.</p>
      <p>대부분의 쌍은 중간까지 올라갔다가 되돌아 내려갑니다. 공이 넘어가기 전에 세 번 되돌아오는 것과 같습니다. 가열하면 꼭대기에 닿을 에너지를 가진 쌍이 늘어나므로 <i>k</i>가 커집니다. <b>아레니우스 식</b>이 그 관계를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i>는 알맞은 방향으로 일어나는 충돌의 수를 나타내고, 지수 항은 에너지가 충분한 분자의 비율입니다. <i>E</i><sub>a</sub>가 클수록 <i>k</i>는 작아지고, <i>k</i>가 온도에 더 민감하게 변합니다. 1/<i>T</i>에 대한 ln <i>k</i>의 그래프는 기울기가 −<i>E</i><sub>a</sub>/<i>R</i>인 직선입니다.</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "장벽을 넘다",
  },
  {
    kicker: '5.7', title: "반응 메커니즘", sub: "반응이 실제로 거치는 단계",
    body: `      <p class="lede">대부분의 반응은 여러 소단계를 거쳐 일어납니다. 그 순서를 <b>반응 메커니즘</b>이라고 하며, 각 단계를 더하면 전체 반응식이 되어야 합니다.</p>
      <p>약 500 K 이하에서 NO<sub>2</sub> + CO → NO + ${CO2} 반응은 그림처럼 두 단계로 진행됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>두 단계를 더하고 양쪽에 있는 것을 소거하면 ${NO3}이(가) 되고, ${NO2} 하나가 남습니다.</p>
      <p>${NO3}은(는) <b>반응 중간체</b>입니다. 한 단계에서 만들어지고 이후 단계에서 소모되며(그림의 빨간색), 전체 반응식에는 나타나지 않습니다.</p>
      <p><b>촉매</b>는 그 반대입니다. 앞 단계에서 소모되고 뒤 단계에서 다시 만들어집니다. 촉매도 전체 반응식에는 나타나지 않지만, 처음부터 존재합니다.</p>
      <p>반응 메커니즘은 가설입니다. 올바른 반응식이 되어야 하고 측정된 속도 법칙(5.8)과 일치해야 합니다. 중간체가 발견되면 그 메커니즘을 뒷받침합니다. 일치하면 그럴듯한 메커니즘이 될 뿐, 증명되는 것은 아닙니다.</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO, 단계별로",
  },
  {
    kicker: '5.8', title: "메커니즘과 속도 법칙", sub: "느린 단계가 속도를 정한다",
    body: `      <p class="lede">반응은 가장 느린 단계, 즉 <b>속도 결정 단계</b>보다 빠르게 진행될 수 없습니다. 첫 번째 단계가 느리면 속도 법칙은 그 느린 단계 자체의 속도 법칙입니다.</p>
      <p>NO<sub>2</sub> + CO에서는 1단계가 느린 소단계 반응이므로, 속도 법칙을 그 단계에서 읽습니다.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO는 나타나지 않습니다. CO는 빠른 2단계에서만 참여하며, 1단계가 ${NO3}을(를) 만드는 속도만큼 빠르게 소모합니다. 이 반응은 ${NO2}에 대해 2차이고 CO에 대해 0차이며, 실험 결과와 같습니다. 전체 반응식만 보면 <i>k</i>[${NO2}][CO]라고 짐작할 수 있지만, 이는 틀렸습니다.</p>
      <p><b>예시.</b> <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup>이고 [${NO2}] = ${MR.no2.toFixed(2)} M이면, 속도 = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s입니다. [CO]가 ${MR.co.toFixed(2)} M이든 그 두 배이든 같습니다. [${NO2}]을 두 배로 하면 ${(4 * MECH_RATE).toFixed(3)} M/s가 됩니다.</p>
      <p>중간체로 나타낸 속도 법칙은 완성된 것이 아닙니다. 중간체의 농도는 실험실에서 정할 수 없기 때문입니다. 느린 단계가 나중에 오고 중간체를 사용하는 경우는 5.9를 보세요.</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "1단계가 병목이다",
  },
  {
    kicker: '5.9', title: "예비 평형 근사", sub: "느린 단계 전의 빠른 평형",
    body: `      <p class="lede">빠른 가역 단계가 느린 단계보다 먼저 오면, 첫 단계는 평형에 도달하고 그 평형이 중간체의 농도를 결정합니다.</p>
      <p>2 NO + ${O2} → 2 ${NO2}의 메커니즘은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>느린 단계에서는 속도 = <i>k</i><sub>2</sub>[${N2O2}][${O2}]이지만 ${N2O2}은(는) 중간체입니다. 1단계는 2단계(공)를 한 번 넘는 동안 앞뒤로 여러 번 오가므로 정반응 속도와 역반응 속도가 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>이것이 5.2에서 측정한 속도 법칙이며, <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>입니다. <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup>, <i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup>이면 <i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>입니다.</p>
      <p>2 NO + ${O2} → 2 ${NO2}이(가) 단일 삼분자 단계로 일어나도 같은 속도 법칙이 나옵니다. 속도 법칙만으로는 둘 중 어느 쪽인지 정할 수 없습니다.</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "오갔다가 넘어간다",
  },
  {
    kicker: '5.10', title: "다단계 에너지 도표", sub: "단계마다 언덕 하나, 중간체마다 골짜기 하나",
    body: `      <p class="lede">메커니즘의 에너지 프로파일에는 소단계마다 장벽이 하나씩 있고, 중간체마다 골짜기가 하나씩 있습니다.</p>
      <p>NO<sub>2</sub> + CO의 경우 첫 번째 언덕은 1단계이고, 그 꼭대기가 첫 번째 전이 상태입니다. 골짜기는 ${NO3} + NO + CO로, 중간체가 있는 단계입니다. 두 번째 언덕은 2단계입니다.</p>
      <p>각 단계의 <i>E</i><sub>a</sub>는 바로 앞 골짜기에서부터 잽니다. 1단계의 값이 더 크므로 1단계가 더 느립니다. <b>속도 결정 단계는 활성화 에너지가 가장 큽니다.</b></p>
      <p>전체 Δ<i>H</i>는 경로와 상관없이 생성물에서 반응물을 뺀 값입니다. 생성 엔탈피로 구하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>프로파일 읽는 법: 언덕의 수로 단계의 수를 세고, 언덕 사이의 골짜기는 중간체이며, 가장 높은 장벽이 느린 단계이고, 양 끝의 에너지 수준으로 Δ<i>H</i>의 부호를 알 수 있습니다.</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "두 단계, 두 개의 장벽",
  },
  {
    kicker: '5.11', title: "촉매 작용", sub: "장벽이 더 낮은 새로운 경로",
    body: `      <p class="lede"><b>촉매</b>는 활성화 에너지가 더 낮은 새로운 메커니즘을 제공해 반응을 빠르게 합니다. 한 단계에서 쓰이고 이후 단계에서 다시 만들어지므로 소모되지 않습니다.</p>
      <p>과산화 수소는 느리게 분해됩니다. 2 ${H2O2} → 2 ${H2O} + ${O2}. 아이오딘화 이온이 이를 빠르게 합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup>는 들어갔다가 다시 나옵니다. IO<sup>−</sup>는 중간체입니다. 느린 단계에서 얻은 속도 법칙은 <i>k</i>[${H2O2}][I<sup>−</sup>]입니다. 촉매는 전체 반응식에는 나타나지 않아도 속도 법칙에는 나타날 수 있습니다.</p>
      <p><i>E</i><sub>a</sub>는 약 ${M.CAT.Ea}에서 약 ${M.CAT.EaCat} kJ/mol로 낮아집니다. ${M.CAT.T} K에서 다른 조건이 같다면 <i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup>에 의해 <i>k</i>는 약 ${sci(M.SPEEDUP, 0)}배가 됩니다. 시작과 끝의 에너지 수준은 변하지 않으므로 Δ<i>H</i>(${M.CAT.dH} kJ)도, 반응이 도달하는 평형도 그대로입니다. 정반응과 역반응은 똑같이 빨라집니다.</p>
      <p><b>촉매의 종류.</b> <b>산–염기</b> 촉매 작용에서는 반응물이 양성자를 얻거나 잃어 더 빠르게 반응합니다. <b>표면</b> 촉매 작용(예: 금속)에서는 반응물이 표면에 결합하여 새로운 중간체를 만들거나 알맞은 방향으로 모이게 됩니다. <b>효소</b>는 활성 부위에 반응물을 결합시키며, 이와 같은 방식으로 작용합니다.</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "더 낮은 경로",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `검은 공 하나는 ${N2O5} 분자 하나입니다. 분해되는 분자마다 ${NO2}(파란색) 두 개가 생기고, 두 개마다 ${O2}(회색) 하나가 생깁니다. 모든 분자는 매초 분해될 확률이 같으므로, 분해되는 분자의 수는 남아 있는 분자의 수에 비례합니다. 곧 1차 반응입니다.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}]를 시간에 대해 나타낸 그래프: ${D.half} s마다 절반으로 줄어들며, 갈수록 더 느리게 감소합니다.`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}](파란색)은 [${N2O5}]이 감소하는 속도의 두 배로 증가하고, [${O2}](회색)는 절반의 속도로 증가합니다. 이 셋이 함께 화학 반응식의 4 : 1 비를 보여 줍니다.`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `이 순간 [${N2O5}]의 접선입니다. 기울기는 음수이며, 현재의 Δ[${N2O5}]/Δt, 즉 ${N2O5}이(가) 소모되는 순간 속도입니다.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`${NO2} 생성 속도`, `${sci(2 * M.useRate(t))} M/s`], ["반응 속도", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `NO와 ${O2}의 세 가지 혼합물에서의 [${O2}]. 실험 2는 실험 1보다 NO가 두 배로 시작하고, 실험 3은 ${O2}이(가) 두 배로 시작합니다.`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`실험 ${i + 1}, [${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "t = 0에서의 접선입니다. 기울기는 초기 속도에 음의 부호를 붙인 값이며, 농도가 변하기 전에 측정하므로 각 실험의 처음 농도를 정확히 알 수 있습니다.", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `반응이 진행되는 동안 각 실험의 속도 k[NO]²[${O2}]입니다. 직선은 초기 속도를 나타냅니다. 반응물이 소모되면서 모든 속도가 감소하므로 초기 속도를 비교합니다.`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A]를 t에 대해 나타낸 그래프: 곡선입니다. ${D.half} s마다 절반이 되는 것은 1차 반응 감소의 특징입니다.`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A]를 t에 대해 나타낸 그래프: 직선이므로 1차 반응입니다. 기울기는 −k입니다.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A]를 t에 대해 나타낸 그래프: 위로 휘는 곡선입니다. 2차 반응이라면 여기서 직선이 나옵니다.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `A ${M.PAIRS.left[0]}개와 B ${M.PAIRS.left[1]}개: A–B 쌍 ${M.PAIRS.left[0] * M.PAIRS.left[1]}개. 쌍이 충돌할 만큼 가까워지는 동안 선이 빨간색으로 바뀝니다.`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `A가 두 배: 쌍이 ${M.PAIRS.right[0] * M.PAIRS.right[1]}개이므로 평균적으로 충돌 횟수도 두 배입니다. 속도 = k[A][B].`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["왼쪽 상자에 대한 비", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "굽은 구조의 오존입니다. 양 끝의 산소 원자는 약하게 결합해 있어, NO가 N 쪽 끝으로 충분히 세게 부딪히면 산소 하나를 가져갈 수 있습니다.", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "일산화 질소입니다. 화살표는 속도를 나타내며, 짧을수록 느립니다. 세 번째 시도만 방향과 에너지를 모두 갖추고 있습니다.", facts: s => [["이번 시도", { wrong: "잘못된 방향", slow: "에너지가 너무 적음", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "각 운동 에너지를 가진 분자의 수입니다. 흐린 곡선은 300 K(더 높음)와 400 K(더 낮고 오른쪽으로 치우침)이고, 진한 곡선은 그 사이에서 움직입니다. 각 곡선 아래 넓이는 1입니다.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["가장 가능성 높은 에너지", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "Eₐ 이상의 에너지를 가진 분자입니다. 온도가 조금만 올라가도 이 꼬리 부분이 훨씬 커집니다.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["Eₐ 이상인 비율", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "활성화 에너지: 충돌이 반응하는 데 필요한 최소 에너지입니다. 온도에 따라 변하지 않습니다.", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "반응이 진행되는 동안 반응하는 쌍의 에너지입니다. 꼭대기가 전이 상태입니다.", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "활성화 에너지: 반응물의 에너지 준위에서 전이 상태까지입니다. 클수록 반응이 느립니다.", facts: () => [["Eₐ (정반응)", `${M.PROF.Ea} kJ/mol`], ["Eₐ (역반응)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH: 생성물의 준위에서 반응물의 준위를 뺀 값입니다. 음수이면 발열 반응입니다. 반응 속도에는 영향을 주지 않습니다.", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "반응하는 한 쌍입니다. 대부분은 중간쯤까지 올라갔다가 되돌아가고, 에너지가 충분한 쌍만 꼭대기를 넘습니다.", facts: () => [["최소한 필요한 값", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `${NO2} 분자 두 개입니다. 1단계에서 O 하나가 한 분자에서 다른 분자로 넘어가 ${NO3} + NO가 됩니다.`, facts: () => [["1단계", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `CO는 1단계가 끝나기를 기다립니다. 2단계에서 ${NO3}에서 O를 가져가 ${CO2}이(가) 되고 ${NO2}을(를) 남깁니다.`, facts: () => [["2단계", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3}은(는) 중간체입니다. 1단계에서 생기고 2단계에서 소모되며, 전체 반응식에는 나타나지 않습니다.`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "1단계" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "NO₃ 존재"]] },
  step1: { text: "느린 단계입니다. 이 단계의 속도 법칙 k₁[NO₂]²이 전체 반응의 속도 법칙입니다.", facts: () => [["속도 법칙", 'k₁[NO₂]²'], ["CO에 대한 차수", '0']] },
  step2: { text: "빠른 단계입니다. 1단계에서 NO₃가 생기는 즉시 소모하므로 반응 속도에는 영향을 주지 않습니다.", facts: () => [["해당 단계의 속도 법칙", 'k₂[NO₃][CO]']] },
  preCurve: { text: "낮은 첫 번째 장벽(빠른 가역 단계), 얕은 골짜기(N₂O₂ + O₂), 높은 두 번째 장벽(느린 단계)입니다.", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "계는 두 번째 장벽을 한 번 넘기 전에 첫 번째 장벽을 여러 번 오갑니다. 그래서 1단계는 평형을 유지합니다.", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["1단계, 정반응", `${a}`], ["1단계, 역반응", `${b}`], ["2단계", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "봉우리 두 개는 두 개의 소단계를 뜻합니다. 그 사이의 골짜기가 중간 단계인 NO₃ + NO + CO입니다.", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "반응물에서 본 1단계의 활성화 에너지입니다. 더 크므로 1단계가 속도 결정 단계입니다.", facts: () => [["속도 법칙", 'k[NO₂]²']] },
  ea2: { text: "중간체의 골짜기에서 위로 잰 2단계의 활성화 에너지입니다. 더 작으므로 2단계는 빠릅니다.", facts: () => [["2단계", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "생성 엔탈피로 구한 전체 ΔH입니다. 어떤 경로로 가든 같습니다.", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "계는 두 장벽을 차례로 한 번씩 넘습니다.", facts: () => [] },
  uncat: { text: "촉매 없는 경로: 높은 장벽 하나입니다. 검은 공은 시도하지만 되돌아갑니다.", facts: () => [['Eₐ', `약 ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "I⁻가 있으면: 새 반응 메커니즘의 단계마다 하나씩, 더 낮은 장벽 두 개가 생깁니다. 빨간 공은 넘어갑니다.", facts: () => [["Eₐ (느린 단계)", `약 ${M.CAT.EaCat} kJ/mol`], ["k가 더 큰 배수", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "촉매가 있을 때와 없을 때의 장벽입니다. 촉매는 Eₐ를 낮추고, 처음과 끝의 준위는 그대로입니다.", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["I⁻ 존재 시", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "ΔH는 처음과 끝의 준위로 정해지므로 촉매가 바꾸지 못합니다.", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
