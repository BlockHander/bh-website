// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "7장", title: "평균에 대한 추론", sub: "μ에 대한 t 절차",
    body: `
      <p class="lede">표본평균은 모평균의 좋은 추정값이지만, 어디까지나 추정값일 뿐입니다. 평균에 대한 추론은 표본만으로 그 추정이 얼마나 좋은지 말해 줍니다.</p>
      <p>이 그림은 시뮬레이션이라서 이번에는 참값을 압니다. 모평균 <i>μ</i> = ${M.CAP.mu}, 모표준편차 ${M.CAP.sigma}인 모집단입니다. 크기 ${M.CAP.n}의 무작위 표본을 계속 뽑고, 각 표본만으로 구간 <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>을 만듭니다.</p>
      <p>구간은 표본에 따라 움직입니다. ${M.CAP.reps}개 중 ${M.CAP_HITS}개가 <i>μ</i>를 포함하고, 빗나간 구간은 빨간색입니다. 오래 반복하면 ${M.CAP.C * 100}%가 포함하며, 이것이 “95% 신뢰”의 뜻입니다.</p>
      <p>이 단원의 내용: 왜 <i>z</i>가 아니라 <i>t</i>인가(7.1), 한 평균에 대한 신뢰구간과 유의성 검정(7.2–7.5, 짝지은 자료 포함), 두 평균의 차에 대한 같은 내용(7.6–7.9), 절차를 고르는 방법(7.10)입니다.</p>
    `,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "표본 스무 개, 구간 스무 개",
  },
  {
    kicker: '7.1', title: "t 분포", sub: "오차를 걱정해야 할까?",
    body: `
      <p class="lede"><i>x̄</i>를 표준화하려면 <i>σ</i>가 필요한데, 우리는 이를 거의 알지 못합니다. 그 자리에 표본의 <i>s</i>를 넣으면 <i>z</i>보다 더 많이 변하는 통계량이 되며, 이것은 <b><i>t</i> 분포</b>를 따릅니다.</p>
      <p>임의 표본에서 <i>x̄</i>의 평균은 <i>μ</i>이고 표준편차는 <i>σ</i>/√<i>n</i>입니다. <i>σ</i> 대신 <i>s</i>를 쓰면 <i>x̄</i>의 <b>표준오차</b>는 <i>s</i>/√<i>n</i>이고,</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i>도 표본마다 달라지며, 작은 표본에서는 너무 작게 나오는 경우가 많아서 <i>t</i>는 <i>z</i>보다 0에서 멀리 떨어지는 일이 더 잦습니다. <i>t</i> 분포는 0을 중심으로 대칭인 종 모양이며, 표준정규분포보다 <b>꼬리가 두껍습니다</b>. 모양은 <b>자유도</b>로 정해집니다. <i>df</i>가 커질수록 <i>s</i>가 <i>σ</i>를 더 잘 나타내고 곡선은 정규분포에 가까워집니다.</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th>95%의 <i>t</i>*</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>그림에서 <i>df</i> = 4일 때 P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)}이고, <i>z</i>는 ${M.normBeyond(M.TD.beyond).toFixed(3)}입니다. 작은 표본에 <i>z</i>* = ${M.Z95.toFixed(2)}을 쓰면 구간이 너무 좁게 나와서, 주장하는 것보다 <i>μ</i>를 덜 자주 포함합니다. <i>t</i>*는 이를 바로잡아 줍니다.</p>
      <p><b>오류는 언제나 가능합니다.</b> 구간이 <i>μ</i>를 놓칠 수 있고, 검정이 참인 귀무가설을 기각할 수도(제1종 오류), 거짓인 귀무가설을 기각하지 못할 수도(제2종 오류) 있습니다. 이 방법들은 얼마나 자주 그런지는 알려 주지만, 이번에 그런지는 알려 주지 않습니다.</p>`,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "정규분포보다 두꺼운 꼬리",
  },
  {
    kicker: '7.2', title: "μ에 대한 신뢰구간", sub: "통계량 ± (임계값)(표준오차)",
    body: `
      <p class="lede"><b>단일 표본 <i>t</i> 구간</b>은 하나의 임의 표본으로 모평균 <i>μ</i>를 추정합니다.</p>
      <p>커피 머신이 ${F.mu0} mL를 따르도록 설정되어 있습니다. 임의로 뽑은 ${F.n}잔의 표본(mL):</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL, <i>s</i> = ${f(O.s)} mL입니다. <i>df</i> = ${O.df}일 때 95% 신뢰수준의 <i>t</i>* = ${O.ts.toFixed(3)}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>그림에서 파란 공은 <i>x̄</i>, 짙은 막대는 양쪽으로 표준오차 1개만큼, 빨간 막대는 구간 전체로 양쪽으로 <i>t</i>* 표준오차만큼입니다.</p>
      <p><b>상황에 맞게 해석하세요.</b> 이 머신이 따르는 모든 컵의 실제 평균 부피를 ${f(O.lo)} mL에서 ${f(O.hi)} mL 사이의 구간이 포함한다고 95% 확신합니다.</p>
      <p><b>오차한계</b> <i>t</i>*·<i>s</i>/√<i>n</i>는 신뢰수준이 높아질수록 커지고(90%: ±${f(M.ONE90.me)}, 99%: ±${f(M.ONE99.me)}), <i>n</i>이 커질수록 1/√<i>n</i>처럼 줄어듭니다. 표본이 4배가 되면 오차한계는 절반이 됩니다.</p>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* 표준오차",
  },
  {
    kicker: '7.2', title: "조건 확인하기", sub: "무작위성, 10% 조건, 정규성 또는 큰 표본",
    body: `
      <p class="lede"><i>t</i> 구간이나 검정은 세 가지 조건이 성립할 때만 믿을 수 있습니다. 계산하기 전에 각 조건을 상황에 맞게 서술하세요.</p>
      <p><b>임의성.</b> 자료가 임의 표본 또는 무작위 배정 실험에서 나왔습니다.</p>
      <p><b>10%.</b> 비복원추출일 때 <i>n</i>은 모집단의 10% 이하여야 관찰값이 거의 독립입니다.</p>
      <p><b>정규성/큰 표본.</b> 모집단이 근사적으로 정규분포이거나 <i>n</i> ≥ 30이어야 합니다. <i>n</i> < 30이고 모집단의 모양을 모르면 표본을 그려 보세요. 심한 치우침과 이상값이 없어야 합니다.</p>
      <p>그림에는 같은 눈금 위에 세 표본이 있습니다.</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>표본</th><th>정규성/큰 표본?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>대체로 대칭, 이상값 없음</td><td>예</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>오른쪽으로 심하게 치우침, 이상값 ${nOut}개</td><td>아니요</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>오른쪽으로 치우침</td><td>예, <i>n</i> ≥ 30</td></tr>
      </table>
      <p>B에서 <i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)}, <i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)}이므로 ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)}보다 큰 값은 이상값이고, ${M.COND_OUT.map(v => f(v, 1)).join(', ')}가 그렇습니다. 값이 ${M.COND.B.length}개뿐이면 <i>x̄</i>와 <i>s</i>가 이 값에 끌려가므로 <i>t</i> 절차를 안전하게 쓸 수 없습니다. C도 치우쳐 있지만 값이 ${M.COND.C.length}개이므로 중심극한정리에 따라 <i>x̄</i>의 표본분포가 정규분포에 가깝습니다.</p>
      <p>커피 컵의 경우 ${F.n} < 30이지만 점도표에 심한 치우침이나 이상값이 없으므로 7.2의 구간은 그대로 유효합니다.</p>
    `,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "t를 적용할 수 있는 표본은?",
  },
  {
    kicker: '7.3', title: "구간으로 주장 뒷받침하기", sub: "μ의 그럴듯한 값",
    body: `
      <p class="lede">신뢰구간은 <i>μ</i>의 그럴듯한 값들을 보여 줍니다. 구간 밖의 주장 값은 그럴듯하지 않고, 구간 안의 값은 그럴듯하지만 증명된 것은 아닙니다.</p>
      <p>기계 제조사는 평균 ${F.mu0} mL를 따른다고 주장합니다. 95% 구간 ${f(O.lo)}에서 ${f(O.hi)} mL는 ${F.mu0}을 포함하지 않습니다(파란 선). 그럴듯한 값이 모두 그보다 작으므로, 이 구간은 기계가 평균 ${F.mu0} mL보다 적게 따른다는 강력한 증거를 줍니다.</p>
      <p>99% 신뢰수준에서 구간은 ${f(M.ONE99.lo)}에서 ${f(M.ONE99.hi)} mL입니다. 이 구간은 ${F.mu0}을 포함하므로 이 수준에서는 주장이 그럴듯합니다. 신뢰수준이 높을수록 구간이 넓어지고, 배제되는 값은 줄어듭니다.</p>
      <p><b>“95% 확신”의 의미.</b> 이 방법은 가능한 모든 임의 표본의 95%에서 <i>μ</i>를 포함합니다. 첫 그림에서 본 것과 같습니다. 이 구간 하나는 <i>μ</i>를 포함하거나 포함하지 않는데, 어느 쪽인지는 알 수 없습니다.</p>
      <p><b>흔한 실수.</b></p>
      <ul>
        <li>“<i>μ</i>가 ${f(O.lo)}와 ${f(O.hi)} 사이에 있을 확률은 95%이다.” 아닙니다. <i>μ</i>는 고정된 값이고, 확률은 방법에 대한 것입니다.</li>
        <li>“컵의 95%는 ${f(O.lo)}에서 ${f(O.hi)} mL를 담는다.” 아닙니다. 구간은 개별 컵이 아니라 <i>평균</i>에 대한 것이며, 개별 컵은 훨씬 더 많이 변합니다.</li>
        <li>“250이 99% 구간에 있으므로 평균은 250이다.” 아닙니다. 그럴듯한 여러 값 중 하나일 뿐입니다.</li>
      </ul>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "250은 그럴듯한 평균일까?",
  },
  {
    kicker: '7.4', title: "μ에 대한 검정 설정하기", sub: "모평균에 대한 가설",
    body: `
      <p class="lede"><b>단일 표본 <i>t</i> 검정</b>은 표본이 모평균의 주장값 <i>μ</i><sub>0</sub>에 반하는 설득력 있는 증거를 주는지 묻습니다.</p>
      <p>품질 검사원이 머신이 어느 방향으로든 목표에서 벗어났는지 확인합니다.</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>여기서 <i>μ</i>는 머신이 따르는 모든 컵의 실제 평균 부피(mL)입니다. 가설은 <i>x̄</i>가 아니라 모수 <i>μ</i>에 대한 것이며, 자료를 보기 전에 정합니다. 덜 채우는 것만 문제라면 <i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0}은 단측 가설이 됩니다.</p>
      <p>유의수준 <i>α</i> = 0.05도 미리 정합니다. 이는 제1종 오류, 즉 <i>H</i><sub>0</sub>이 참인데 기각할 확률입니다.</p>
      <p>조건은 구간의 경우와 같습니다. 임의 표본이고, ${F.n}잔은 따라진 전체 컵의 10% 미만이며, ${F.n} < 30이므로 표본에 심한 치우침이나 이상값이 없어야 합니다.</p>
      <p>검정이 답하는 질문: 표본평균 ${f(O.xbar)} mL(파란색)는 ${F.mu0}보다 작습니다. 표준오차로 셀 때 우연만으로는 설명하기 어려울 만큼 충분히 작은가?</p>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "x̄는 250에서 얼마나 떨어져 있을까?",
  },
  {
    kicker: '7.5', title: "μ에 대한 검정 수행하기", sub: "t 통계량과 p값",
    body: `
      <p class="lede">검정통계량은 <i>x̄</i>가 <i>μ</i><sub>0</sub>에서 표준오차 몇 개만큼 떨어져 있는지 셉니다. <b>p-값</b>은 <i>H</i><sub>0</sub>이 참일 때 그만큼 또는 그보다 극단적인 결과가 나올 확률입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p><i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0}이면 양쪽 꼬리를 모두 셉니다(빨간색). p-값 = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}.</p>
      <p><b>상황에 맞게 결론을 쓰세요.</b> ${p3(M.P1)} < <i>α</i> = 0.05이므로 <i>H</i><sub>0</sub>을 기각합니다. 이 머신이 따르는 모든 컵의 실제 평균 부피가 ${F.mu0} mL가 아니라는 설득력 있는 증거가 있습니다.</p>
      <p><b>p-값 해석:</b> 실제 평균이 ${F.mu0} mL라고 가정할 때, 컵 ${F.n}잔의 임의 표본에서 표본평균이 ${F.mu0}에서 ${f(O.xbar)} mL만큼, 어느 방향으로든 우연만으로 떨어져 나올 확률은 ${p3(M.P1)}입니다.</p>
      <p>이 검정은 7.3의 95% 구간과 일치하며, 그 구간은 ${F.mu0}을 제외했습니다. <i>α</i> = 0.05의 양측 검정은 95% 구간이 제외하는 값들을 정확히 기각합니다. <i>α</i> = 0.01에서는 ${F.mu0}이 99% 구간 안에 있으므로 기각하지 않습니다.</p>
      <p>기각하지 못한다고 해서 <i>H</i><sub>0</sub>이 참임이 보이는 것은 아닙니다. 증거가 설득력 있지 않다는 뜻일 뿐입니다.</p>
    `,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "p값: 양쪽 꼬리",
  },
  {
    kicker: '7.5', title: "대응 자료", sub: "차이로 이루어진 하나의 표본",
    body: `
      <p class="lede">각 개체를 두 번 측정했거나 개체들이 짝을 이루고 있다면, <b>차</b>를 분석하세요. 차는 하나의 표본이므로 일표본 <i>t</i> 절차를 적용할 수 있습니다.</p>
      <p>무작위로 뽑은 학생 ${M.PAIR.n}명이 짧은 강좌 전후에 읽기 속도 검사(분당 단어 수)를 받습니다. 그림에서 각 학생은 전(회색)과 후(검정)를 잇는 막대입니다. 막대들이 0에서 시작하도록 옮겨지고, 막대의 길이가 차 <i>d</i> = 후 − 전입니다.</p>
      <table class="data">
        <tr><th>전</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>후</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)}, <i>s</i><sub><i>d</i></sub> = ${f(PD.s)}. <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0, <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0을 검정하세요. 여기서 <i>μ</i><sub><i>d</i></sub>는 이와 같은 학생들의 실제 평균 향상 정도입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>p-값 = ${p3(M.P_PAIR)}: 강좌가 평균 읽기 속도를 높인다는 설득력 있는 증거가 있습니다. <i>μ</i><sub><i>d</i></sub>의 95% 신뢰구간은 분당 ${f(PD.lo)}에서 ${f(PD.hi)} 단어입니다(빨간색).</p>
      <p>조건은 차에 대해 확인합니다. 무작위 표본이고, ${PD.n}이(가) 이와 같은 전체 학생의 10% 미만이며, ${PD.n}이(가) 30 미만이므로 차의 점도표에 뚜렷한 치우침이나 이상값이 없어야 합니다.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "쌍이 차이가 된다",
  },
  {
    kicker: '7.6', title: "μ₁ − μ₂에 대한 신뢰구간", sub: "독립인 두 표본",
    body: `
      <p class="lede">두 모집단(또는 두 처리)의 평균을 비교하려면 <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub>에 대한 <b>이표본 <i>t</i> 구간</b>을 사용합니다.</p>
      <p>한 평가자가 같은 손전등에서 두 브랜드 건전지의 무작위 표본을 시험합니다(불이 켜진 시간).</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i> (h)</th><th><i>s</i> (h)</th></tr>
        <tr><td>브랜드 A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>브랜드 B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>자유도.</b> 공학 도구는 별도의 공식을 사용하며, 여기서는 <i>df</i> = ${TT.df.toFixed(1)}, 따라서 <i>t</i>* = ${TT.ts.toFixed(3)}입니다. 이를 쓰지 않을 때의 보수적인 선택은 더 작은 <i>n</i> − 1 = ${TT.dfc}, <i>t</i>* = ${TT.tsc.toFixed(3)}이며, 구간이 조금 더 넓은 (${f(M.CI_C[0])}, ${f(M.CI_C[1])})이 됩니다. 어느 쪽을 썼는지 밝히세요.</p>
      <p><b>조건:</b> 서로 독립인 두 무작위 표본(또는 무작위 배정으로 만든 두 집단), 각 <i>n</i> ≤ 모집단의 10%, 각 <i>n</i> ≥ 30이거나 두 표본 모두 뚜렷한 치우침이나 이상값이 없어야 합니다.</p>
      <p><b>해석:</b> ${f(TT.lo)}에서 ${f(TT.hi)}시간까지의 구간이 건전지 평균 수명의 실제 차(브랜드 A 빼기 브랜드 B)를 포함한다고 95% 확신합니다.</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "표본 둘, 차이 하나",
  },
  {
    kicker: '7.7', title: "μ₁ − μ₂에 대한 주장 뒷받침하기", sub: "0은 어디에 있을까?",
    body: `
      <p class="lede">평균의 차에서 살펴볼 값은 대개 0, 즉 차이 없음입니다. 0이 구간 밖에 있으면, 그 구간은 차이가 있다는 설득력 있는 증거를 줍니다.</p>
      <p><b>주장 1: 브랜드 A가 평균적으로 더 오래간다.</b> ${f(TT.lo)}에서 ${f(TT.hi)}시간까지의 모든 값이 양수이므로 0은 그럴듯하지 않습니다. 따라서 <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, 즉 브랜드 A가 평균적으로 더 오래간다는 설득력 있는 증거가 있습니다.</p>
      <p><b>주장 2: 브랜드 A가 평균적으로 ${M.TWO.claim}시간 이상 더 오래간다.</b> ${M.TWO.claim}은(는) 구간 안에 있으므로 그럴듯하지만, 그보다 훨씬 작은 값, 즉 ${f(TT.lo)}까지도 그럴듯합니다. 이 구간은 이 주장을 뒷받침하는(또는 반박하는) 설득력 있는 증거를 주지 않습니다.</p>
      <p>부호는 뺄셈의 순서와 함께 읽으세요. A − B가 ${f(TT.lo)}에서 ${f(TT.hi)}이라는 말은 B − A가 ${f(-TT.hi)}에서 ${f(-TT.lo)}이라는 말과 같습니다.</p>
      <p>결론은 표집한 모집단들의 평균에 관한 것입니다. 자료가 무작위 배정 실험에서 나왔다면 인과관계에 관한 결론도 될 수 있지만, 무작위 표본에서 나왔다면 그렇지 않습니다.</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0은 밖, 2는 안",
  },
  {
    kicker: '7.8', title: "μ₁ − μ₂에 대한 검정 설정하기", sub: "대응일까, 두 표본일까?",
    body: `
      <p class="lede">먼저 자료가 어떻게 만들어졌는지 판단하세요. 각 개체에 대한 두 번의 측정이나 짝지은 자료는 차에 대한 <b>대응 <i>t</i> 검정</b>을, 독립인 두 집단은 <b>이표본 <i>t</i> 검정</b>을 사용합니다.</p>
      <p>독립인 두 집단의 경우:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>문맥에 맞게 <i>μ</i><sub>1</sub>과 <i>μ</i><sub>2</sub>를 정의하고, 어느 쪽에서 어느 쪽을 빼는지 밝힙니다. 짝지은 자료에서는 모수가 평균 차 <i>μ</i><sub><i>d</i></sub> 하나입니다.</p>
      <p><b>왜 중요할까요?</b> 7.5의 읽기 속도를 독립인 두 표본으로 잘못 다루면 다음과 같습니다.</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>p-값</th></tr>
        <tr><td>대응(옳음)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>이표본(틀림)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>평균도 같고 차 ${f(W.d)}도 같습니다. 그러나 학생들 사이의 차이(<i>s</i> ≈ 분당 ${f(W.B.s, 0)} 단어)는 한 학생 안에서의 변화(<i>s</i><sub><i>d</i></sub> = ${f(PD.s)})보다 훨씬 큽니다. 이표본 분석은 이 학생 간 퍼짐을 모두 잡음으로 취급하고, 짝짓기는 이를 없애 줍니다. 그림에서 파란 구간은 틀린 분석, 빨간 구간은 옳은 분석입니다.</p>
      <p>이표본 절차는 집단이 독립이어야 하는데, 한 학생의 전후 점수는 독립이 아닙니다.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "같은 자료, 두 가지 분석",
  },
  {
    kicker: '7.9', title: "μ₁ − μ₂에 대한 검정 수행하기", sub: "두 표본 t 검정",
    body: `
      <p class="lede">검정통계량은 표본평균의 차에서 <i>H</i><sub>0</sub> 아래의 값을 뺀 것을 표준오차의 개수로 나타낸 값입니다.</p>
      <p>7.6의 평가자는 브랜드 A가 더 오래가는지 미리 물었습니다. <i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0, <i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0이며, 각 <i>μ</i>는 이 손전등에서 그 브랜드의 실제 평균 수명이고 <i>α</i> = 0.05입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p><i>df</i> = ${TT.df.toFixed(1)}(공학 도구)일 때 p-값은 P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)}이며, 빨간 꼬리 부분입니다(모서리에 확대해 표시). 보수적인 <i>df</i> = ${TT.dfc}에서는 ${p3(M.P2C)}입니다. 어느 쪽이든 0.05보다 작습니다.</p>
      <p><b>결론:</b> <i>H</i><sub>0</sub>을 기각합니다. 이 손전등에서 브랜드 A 건전지가 브랜드 B보다 평균적으로 더 오래간다는 설득력 있는 증거가 있습니다.</p>
      <p>두 표준편차를 합동하지 마세요. AP 과정에서는 위의 합동하지 않은 표준오차를 사용합니다. 또한 일표본 검정을 두 번 하여 비교하지 마세요. 질문이 차에 관한 것이므로 절차도 차에 관한 것이어야 합니다.</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "A가 더 오래 갈까?",
  },
  {
    kicker: '7.10', title: "절차 선택하기", sub: "선택하고, 수행하고, 전달하기",
    body: `
      <p class="lede">작업의 대부분은 선택에 있습니다. 순서대로 물으세요. 어떤 종류의 모수인가, 표본은 몇 개인가, 추정인가 검정인가?</p>
      <p><b>평균인가 비율인가?</b> 양적 자료(개체마다 측정값 하나)는 평균 <i>μ</i>와 <i>t</i>로 이어집니다. 범주형 자료(예 또는 아니요)는 비율 <i>p</i>와 <i>z</i>로 이어집니다(6장). 평균에서 <i>t</i>를 쓰는 것은 <i>σ</i>를 <i>s</i>로 추정하기 때문입니다.</p>
      <p><b>일표본, 대응, 이표본?</b> 대응 자료는 차의 일표본입니다. 독립인 두 표본이나 두 처리 집단에는 이표본 절차를 씁니다.</p>
      <p><b>구간인가 검정인가?</b> “추정”이나 “얼마나”는 구간을, “설득력 있는 증거가 있는가”는 검정을 요구합니다.</p>
      <table class="data">
        <tr><th>절차</th><th>표준오차</th><th><i>df</i></th></tr>
        <tr><td>일표본 <i>t</i></td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td>대응 <i>t</i></td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1 (쌍의 수)</td></tr>
        <tr><td>이표본 <i>t</i></td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>공학 도구, 또는 더 작은 <i>n</i> − 1</td></tr>
      </table>
      <p><b>그다음 전달하세요.</b> 네 단계로 합니다. <b>State</b>: 모수와 가설(또는 신뢰수준)을 문맥에 맞게 씁니다. <b>Plan</b>: 절차의 이름을 밝히고 무작위, 10%, 정규/큰 표본 조건을 확인합니다. <b>Do</b>: 통계량, <i>df</i>, p-값 또는 구간을 구합니다. <b>Conclude</b>: 문맥에 맞게 <i>α</i>와 연결해 결론을 내리되, 설계가 허용하는 것 이상을 주장하지 않습니다.</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "어떤 절차일까?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `모집단입니다. 시뮬레이션이기 때문에 알 수 있을 뿐이며, 정규분포이고 평균은 ${M.CAP.mu}, 표준편차는 ${M.CAP.sigma}입니다. 실제로는 우리가 볼 수 없는 대상입니다.`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `모집단에서 뽑은 크기 ${M.CAP.n}의 무작위 표본과 그 평균 x̄(파란색)입니다. 표본이 바뀔 때마다 x̄와 s가 달라집니다.`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `표본마다 하나씩 그린 95% t 구간으로, x̄ ± t*·s/√n이며 t* = ${M.CAPS[0].ts.toFixed(3)}(df = ${M.CAP.n - 1})입니다. 검은색은 μ를 포함하고, 빨간색은 놓칩니다. 표본을 많이 뽑으면 95%가 μ를 포함합니다.`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["μ를 포함함", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "모집단 평균 μ는 모든 구간이 포착하려는 모수입니다. 움직이지 않으며, 움직이는 것은 구간입니다.", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "표준정규곡선입니다. σ를 알 때 z = (x̄ − μ)/(σ/√n)의 분포입니다.", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z* (95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "현재 자유도에서의 t 분포입니다. 0을 중심으로 대칭이며, 정규분포보다 꼬리가 두껍습니다. df가 커질수록 정규분포에 가까워집니다.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "바깥쪽 5%로, ±t*보다 바깥입니다. 자유도가 작으면 t*는 멀리 있고, df가 커지면 z* = 1.96에 가까워집니다.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t* (95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `표본 A: 값 ${M.COND.A.length}개, 대체로 대칭이고 이상값이 없습니다. 크기는 작지만 t 절차를 안전하게 쓸 수 있습니다.`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `표본 B: 값이 ${M.COND.B.length}개뿐이고, 오른쪽으로 크게 치우쳐 있으며, Q₃ + 1.5·IQR을 넘는 이상치(빨간색)가 있습니다. 정규성/대표본 조건이 충족되지 않으므로 t를 사용하지 마세요.`,
    facts: () => [["Q₁, Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["위쪽 울타리", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `표본 C: 이것도 오른쪽으로 치우쳐 있지만 n = ${M.COND.C.length} ≥ 30이므로 x̄의 표본분포는 정규분포에 가깝습니다(중심극한정리).`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `기계에서 무작위로 뽑은 컵 ${F.n}개의 용량(mL)입니다.`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "표본평균 x̄: μ의 점추정값이며 신뢰구간의 중심입니다.", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `95% 신뢰구간: x̄ ± t*·SE. 검은 막대는 양쪽으로 각각 SE 1개 길이이고, 빨간 막대는 양쪽으로 각각 t* = ${O.ts.toFixed(3)}개의 SE 길이입니다.`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `주장된 평균 ${F.mu0} mL입니다. 이 값은 95% 신뢰구간 밖에 있으므로 μ의 타당한 값이 아닙니다.`, facts: () => [['μ₀', `${F.mu0} mL`], ["95% 신뢰구간", `${f(O.lo)} to ${f(O.hi)}`], ["99% 신뢰구간", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `자유도 df = ${O.df}인 t분포: μ가 정말 ${F.mu0}라면 t = (x̄ − ${F.mu0})/SE가 표본마다 어떻게 달라지는지 보여 줍니다.`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "이 표본의 t가 놓인 위치와 p-값: Hₐ가 양측이므로 그 값보다 바깥쪽 양쪽 꼬리의 넓이입니다.", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "각 막대는 학생 한 명입니다. 이전(회색)과 이후(검은색)를 나타냅니다. 학생들끼리는 많이 다르지만, 각 학생의 변화는 작습니다.", facts: () => [['students', `${PD.n}`], ["이전 SD", f(W.B.s)], ["이후 SD", f(W.A.s)]] },
  diffs: { text: "같은 막대를 각각 0에서 시작하도록 옮긴 것입니다. 막대 길이는 그 학생의 차이, 즉 이후 − 이전입니다. 이 차이들이 분석하는 하나의 표본입니다.", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "평균 차이 μ_d에 대한 쌍체 95% 신뢰구간입니다. 0은 구간에서 한참 벗어나 있습니다.", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "잘못된 분석: 같은 데이터를 독립인 두 표본으로 취급했습니다. 표준오차에 학생 간 변동이 모두 들어가므로 구간이 넓어지고 0을 포함합니다.", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `A 브랜드 건전지 ${A.n}개의 수명과 그 평균(파란 막대)입니다.`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `B 브랜드 건전지 ${B.n}개의 수명과 그 평균(파란 막대)입니다.`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "μ_A − μ_B에 대한 95% 이표본 t 신뢰구간: 표본평균의 차 ± t*·SE입니다.", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `구간에 비추어 본 두 주장: 0(차이 없음)은 구간 밖에 있으므로 타당하지 않습니다. ${M.TWO.claim}시간은 구간 안에 있으므로 타당하지만 입증된 것은 아닙니다.`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `이표본 공식으로 구한 자유도 df = ${TT.df.toFixed(1)}인 t분포입니다.`, facts: () => [['df', TT.df.toFixed(1)], ["보수적 df", `${TT.dfc}`]] },
  pval2: { text: "이표본 t가 놓인 위치와 p-값: Hₐ가 μ_A − μ_B > 0이므로 그 값보다 위쪽의 넓이입니다.", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "검정 절차를 고르는 질문: 어떤 종류의 데이터인지(그리고 어떤 모수인지), 그다음 데이터가 어떻게 얻어졌는지.", facts: () => [['quantitative', "평균, t"], ['categorical', "비율, z"]] },
  path: { text: "이 예시가 질문들을 거쳐 최종 절차에 이르는 경로입니다.", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
