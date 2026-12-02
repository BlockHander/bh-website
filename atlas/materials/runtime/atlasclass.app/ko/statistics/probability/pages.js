// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "4장", title: "확률과 확률변수", sub: "우연을 세어 보기",
    body: `
      <p class="lede">우연은 한 번 한 번의 결과로는 예측할 수 없지만, 오랫동안 반복하면 예측할 수 있습니다. 확률은 이 장기적인 규칙성을 다루는 수학입니다.</p>
      <p>그림에서 각 공은 ${G.n}줄의 못 사이를 떨어집니다. 못마다 왼쪽이나 오른쪽으로 갈 가능성이 같아서, 다음 공이 어디에 떨어질지는 아무도 말할 수 없습니다.</p>
      <p>그래도 공 ${G.balls}개가 쌓이면 예측할 수 있는 모양이 됩니다. 빨간 표시는 공이 떨어지기 전에 계산해 둔, 각 칸의 기대 높이입니다. 가운데 세 칸에는 공의 ${f(100 * P_MID, 1)}%가 들어가야 하며, 실제로는 ${G.balls}개 중 ${N_MID}개, 즉 ${f(100 * N_MID / G.balls, 1)}%가 들어 있습니다.</p>
      <p>이 장에서는 어떤 패턴이 단지 우연인지 살펴보고, 시뮬레이션으로 확률을 추정하며, 확률을 결합하는 규칙(여사건, “또는”, “그리고”, 조건부확률, 독립)을 세웁니다. 그런 다음 결과를 수로 바꿉니다. <b>확률변수</b>는 평균과 표준편차를 가진 분포를 가지며, 이들은 정해진 방식으로 결합됩니다. 두 분포가 계속 등장합니다. 하나는 <b>이항분포</b>(그림의 판)이고 다른 하나는 <b>기하분포</b>입니다.</p>
    `,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "갈턴 보드",
  },
  {
    kicker: '4.1', title: "무작위 패턴과 비무작위 패턴", sub: "그저 우연일까?",
    body: `
      <p class="lede"><b>확률 과정</b>은 우연에 따라 결과를 만들어 냅니다. 연속과 몰림도 그 결과의 일부이므로, 무작위 데이터에서 보이는 패턴이 꼭 의미가 있는 것은 아닙니다.</p>
      <p>그림의 한 격자는 공정한 동전을 ${M.RUNS.n}번 던진 결과입니다. 다른 하나는 무작위처럼 보이려고 사람이 적어 낸 것입니다. 사람들은 연속을 피하는데, 바로 그것이 들통나는 이유입니다.</p>
      ${tbl(['', "실제 던지기", "지어낸 것"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["H ↔ T 바뀜", M.REAL_SW, M.INV_SW], ["최장 연속", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>공정한 동전을 던진 뒤 다음 던지기에서 면이 바뀔 확률은 1/2이므로, 바뀐 횟수는 약 ${(M.RUNS.n - 1) / 2}번이 보통입니다. 조작한 수열은 ${M.INV_SW}번 바뀌고, 실제 수열은 ${M.REAL_SW}번 바뀝니다.</p>
      <p><b>우연만으로 이런 일이 얼마나 자주 생길까요?</b> 공정한 동전을 ${M.RUNS.n}번 던지는 시뮬레이션 ${M.RUNS.sims.toLocaleString('en-US')}세트(막대)에서 ${f(100 * M.P_GE5, 0)}%가 5회 이상 연속을 보였습니다. 최장 연속이 ${M.INV_RUN.len} 이하인 경우는 ${f(100 * M.P_LE_INV, 1)}%뿐이었습니다. 뒷면이 ${M.REAL_RUN.len}번 연속 나온 것은 흔한 일입니다. 이상한 쪽은 조작한 수열입니다.</p>
      <p>그러므로 농구 선수의 연속 득점이나 한 마을에서 병이 몰려 생기는 일은 그것만으로는 아무것도 증명하지 않습니다. 먼저 우연이 그런 패턴을 얼마나 자주 만드는지 물어보세요. 이 질문은 이 과정 전체에 계속 이어집니다.</p>
    `,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "어느 쪽이 무작위일까?",
  },
  {
    kicker: '4.2', title: "시뮬레이션으로 확률 추정하기", sub: "장기 상대도수",
    body: `
      <p class="lede">어떤 결과의 <b>확률</b>은 아주 많이 반복했을 때 그 결과가 나타나는 비율입니다.</p>
      <p><b>큰 수의 법칙.</b> 우연 과정을 점점 더 많이 반복하면 어떤 결과의 상대도수는 그 확률에 가까워집니다. 그림에서 1번째 시행은 처음 ${L10[0].n}번 던졌을 때 6이 ${L10[0].sixes}번(${f(L10[0].prop, 3)}), ${L10[1].n}번 던졌을 때 ${L10[1].sixes}번(${f(L10[1].prop, 3)}), ${L10[2].n}번 던졌을 때 ${L10[2].sixes}번(${f(L10[2].prop, 3)})이었습니다. 모든 시행은 처음에는 흔들리다가 1/6 ≈ ${f(1 / 6, 3)} 근처에 자리 잡습니다.</p>
      <p>이것은 장기적으로만 성립하는 말입니다. 주사위는 기억이 없습니다. 6이 나오지 않은 뒤에도 6이 나올 가능성은 더 커지지 않습니다. 초기의 치우침은 바로잡히는 것이 아니라 뒤따르는 많은 던지기에 묻힙니다.</p>
      <p><b>시뮬레이션</b>은 우연 과정을 흉내 내어 확률을 추정합니다.</p>
      <p>1. 난수로 한 번의 시행을 어떻게 흉내 낼지 설명합니다. 2. 무엇을 기록할지 정합니다. 3. 시행을 많이 반복합니다. 4. 상대도수를 추정값으로 삼습니다.</p>
      <p><b>예.</b> 주사위를 네 번 던질 때 6이 적어도 한 번 나올 확률은 얼마일까요? 한 번의 시행은 1부터 6까지의 난수 네 개를 뽑는 것이며, 각각이 한 번의 던지기입니다. 그중 6이 있는지 기록합니다. 처음 ${M.SIM4.show}번의 시행:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["6이 나올까?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>${M.SIM4.trials}번의 시행 중 ${M.SIM4_HITS}번에서 6이 나왔으므로 추정값은 ${f(M.SIM4_HITS / M.SIM4.trials, 3)}입니다. 정확한 값(4.3)은 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}입니다. 시행을 더 많이 하면 평균적으로 추정값이 이 값에 더 가까워집니다. 난수표를 쓸 때는 1–6을 주사위의 눈으로 쓰고 0, 7, 8, 9는 건너뜁니다.</p>
    `,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "비율이 안정된다",
  },
  {
    kicker: '4.3', title: "확률 입문", sub: "표본공간, 사건, 여사건",
    body: `
      <p class="lede">우연 과정의 <b>표본공간</b> S는 가능한 모든 결과의 집합입니다. <b>사건</b>은 결과들의 집합이며, 그 확률은 0에서 1 사이의 수입니다.</p>
      <p>주사위 두 개를 던집니다. 표본공간은 6 × 6 = 36개의 결과로 이루어지며, 그림에서 타일 하나가 결과 하나이고 모두 <b>같은 정도로 일어날 수 있습니다</b>. 결과가 같은 정도로 일어날 수 있을 때,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>사건 A “합이 7이다”에는 결과가 ${M.SEVENS.length}개(빨간색) 있습니다. (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). 따라서 P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}입니다. 순서가 중요합니다. (1, 6)과 (6, 1)은 서로 다른 결과입니다.</p>
      <p>모든 사건은 0 ≤ P(A) ≤ 1이고, P(S) = 1입니다. S 안의 어떤 일은 반드시 일어납니다. 확률이 0인 사건은 절대 일어나지 않고, 확률이 1인 사건은 항상 일어납니다.</p>
      <p><b>여사건</b> A<sup>C</sup>는 A가 일어나지 않는 사건입니다. A와 A<sup>C</sup>는 공통된 결과가 없고 합치면 S를 이루므로,</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>여사건은 “적어도 하나”를 구하는 빠른 방법입니다. P(6이 적어도 한 번) = 1 − P(6이 없음) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36입니다. 맨 윗줄과 오른쪽 열의 타일을 세어 보면 ${M.AT_LEAST_ONE6}개입니다.</p>
    `,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "서른여섯 가지 결과",
  },
  {
    kicker: '4.4', title: "배반사건", sub: "동시에 일어날 수 없는 사건",
    body: `
      <p class="lede">두 사건이 동시에 일어날 수 없을 때, 즉 P(A ∩ B) = 0일 때 두 사건은 <b>서로 배반</b>(분리)이라고 합니다.</p>
      <p>표기법: A ∩ B(“A 그리고 B”)는 둘 다 일어나는 사건이고, A ∪ B(“A 또는 B”)는 적어도 하나가 일어나는 사건입니다. <b>벤 다이어그램</b>에서 직사각형은 표본공간이며, 여기서는 넓이를 비율에 맞게 그렸습니다. 각 영역의 넓이가 곧 그 확률입니다.</p>
      <p>헌혈자의 ABO 혈액형은 네 가지 중 하나입니다.</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>“A형”과 “B형”은 서로 배반입니다. 둘 다인 사람은 없습니다(AB형은 별개의 혈액형입니다). 두 원이 겹치지 않으므로 넓이는 그냥 더하면 됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>그림의 다트는 무작위로 떨어지므로, 어떤 영역에 떨어진 비율은 그 영역의 넓이에 가까워집니다. A 또는 B에 떨어진 비율은 ${f(M.P_A_OR_B)}에 가까워집니다. 나머지인 O 또는 AB의 확률은 ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}입니다.</p>
      <p>이렇게 확률을 더하는 것은 사건이 서로 배반일 때만 가능합니다. 사건이 겹칠 수 있다면 겹친 부분이 두 번 계산됩니다(4.6).</p>
    `,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "겹치지 않음",
  },
  {
    kicker: '4.5', title: "조건부확률", sub: "B가 주어졌을 때 A의 확률",
    body: `
      <p class="lede"><b>조건부확률</b> P(A | B)는 B가 일어났다는 조건에서 A가 일어날 확률입니다. B를 알면 표본공간이 B로 줄어듭니다.</p>
      <p>한 조사에서 운전자 ${M.TOT}명에게 지난 한 달 동안 운전 중에 문자를 보낸 적이 있는지 물었습니다.</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>운전자 한 명을 무작위로 뽑습니다. T를 “문자 보냄”, Y를 “16–24세”라고 하겠습니다. P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}입니다. 그러나 운전자가 16–24세라는 조건에서는 그 행만 셉니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>오른쪽 그림은 각 행을 따로 보여 줍니다. 젊은 운전자의 ${f(M.P_T_GIVEN_Y)}이(가) 문자를 보냈고, 나이가 더 많은 운전자는 ${f(M.P_T_GIVEN_O)}이(가) 보냈습니다.</p>
      <p><b>순서가 중요합니다.</b> P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}입니다. 문자를 보낸 운전자 가운데 ${f(100 * M.P_Y_GIVEN_T, 1)}%가 젊었습니다. 분자는 같고, 분모는 조건으로 주어진 쪽입니다.</p>
      <p>정의를 바꿔 쓰면 <b>곱셈 법칙</b> P(A ∩ B) = P(B) · P(A | B)가 됩니다. P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}.</p>
    `,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "행이 주어졌을 때",
  },
  {
    kicker: '4.5', title: "나무 그림", sub: "가지를 따라 곱하고, 가지를 가로질러 더한다",
    body: `
      <p class="lede">우연 과정이 여러 단계로 일어날 때, <b>나무 그림</b>은 각 단계의 결과를 가지로 나타냅니다. 한 경로의 확률은 그 경로를 따라 놓인 확률들의 곱입니다.</p>
      <p>모집단의 ${f(100 * TS.prev, 0)}%가 어떤 질병을 갖고 있습니다. 선별 검사는 질병이 있는 사람의 ${f(100 * TS.sens, 0)}%에게, 질병이 없는 사람의 ${f(100 * TS.fpr, 0)}%에게 양성으로 나옵니다. 두 번째 단계의 가지는 조건부확률입니다. ${TS.sens}은(는) P(+ | 질병)입니다.</p>
      ${tbl(['path', 'probability', "1000명당"], [["질환 있음, +", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["질환 있음, −", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["질환 없음, +", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["질환 없음, −", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>두 경로가 양성 검사 결과로 이어집니다. 두 경로는 서로 배반이므로 확률을 더합니다. P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}.</p>
      <p>어떤 사람이 양성으로 나왔습니다. 이 사람이 질병(C)을 가졌을 확률은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>약 ${f(100 * M.P_D_POS, 0)}%에 불과합니다. 1000명 중에는 진짜 양성이 ${M.NAT[0]}명, 가짜 양성이 ${M.NAT[2]}명 있습니다. 질병이 드물기 때문에, 건강한 많은 사람 속의 소수의 오류가 실제 환자 수보다 많아집니다. 그림은 ${M.TREE.tokens}명을 무작위로 나무 그림 아래로 내려보냅니다. 빨간색과 파란색 잎을 지켜보세요.</p>
    `,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "선별 검사",
  },
  {
    kicker: '4.6', title: "독립사건과 합사건", sub: "덧셈 법칙, 그리고 하나를 알아도 다른 하나에 대해 알려 주는 것이 없는 경우",
    body: `
      <p class="lede">사건 A와 B는 한 사건이 일어났다는 것을 알아도 다른 사건의 확률이 변하지 않을 때 <b>독립</b>입니다: P(A | B) = P(A).</p>
      <p>어느 학교에서 학생의 ${f(100 * M.COURSE.S, 0)}%가 AP Statistics(S)를, ${f(100 * M.COURSE.B, 0)}%가 AP Biology(B)를 수강하고, ${f(100 * M.COURSE.SB, 0)}%는 두 과목을 모두 수강합니다. 두 원이 겹칩니다.</p>
      <p><b>덧셈 법칙.</b> P(S)와 P(B)를 더하면 겹치는 부분(빨간색)이 두 번 세어지므로, 한 번을 빼 줍니다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>따라서 ${f(M.P_NEITHER)}는 두 과목 모두 수강하지 않습니다. 서로 배반인 사건에서는 P(A ∩ B) = 0이므로, 이 법칙은 4.4에서 본 식이 됩니다.</p>
      <p><b>독립 확인하기.</b> P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)}이지만, P(S) = ${f(M.COURSE.S)}입니다. 학생이 Biology를 수강한다는 것을 알면 Statistics를 수강할 가능성이 높아지므로, S와 B는 독립이 아닙니다. 같은 확인을 다른 방식으로 하면, 독립이라면 P(S ∩ B)는 P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)}와 같아야 하지만 실제로는 ${f(M.COURSE.SB)}입니다.</p>
      <p>독립인 사건에서만 곱셈 법칙이 P(A ∩ B) = P(A) · P(B)가 됩니다. 서로 다른 두 주사위는 독립입니다: P(둘 다 6) = 1/6 × 1/6 = 1/36.</p>
      <p>두 개념을 혼동하지 마세요. 확률이 0보다 큰 배반 사건은 결코 독립이 아닙니다. 한 사건이 일어나면 다른 사건의 확률이 0으로 떨어지기 때문입니다. 4.5에서 P(문자를 보냄 | 16–24) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(문자를 보냄) = ${f(M.P_T, 3)}이므로, 문자 보내기와 연령대는 독립이 아닙니다.</p>`,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "두 번 센 부분",
  },
  {
    kicker: '4.7', title: "확률변수와 확률분포", sub: "숫자로 나타낸 결과",
    body: `
      <p class="lede"><b>확률변수</b>는 우연한 과정의 결과에 따라 수치 값을 갖습니다. <b>확률분포</b>는 그 변수가 가질 수 있는 값과 각 값의 확률을 나타냅니다.</p>
      <p>X를 한 도시에서 무작위로 뽑은 가구가 소유한 자동차 수라고 합시다. X는 <b>이산</b>변수입니다. 따로따로 떨어진 값들만 가집니다.</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>올바른 분포에서는 모든 확률이 0과 1 사이이고, 그 합이 1입니다. 그림에서 막대는 P(X = <i>x</i>)입니다. 검은 계단은 <b>누적</b>확률 P(X ≤ <i>x</i>)로, 왼쪽부터 막대를 더한 값입니다.</p>
      <p>표현을 꼼꼼히 읽으세요:</p>
      <p>P(X ≥ 2), “2 이상”: ${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)}, 또는 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}.<br>P(X > 2), “2 초과”: ${f(1 - M.CUM[2])}, 2는 포함하지 않습니다.<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}.</p>
      <p>빨간 점은 무작위로 뽑은 가구로, 지금까지 각 값이 차지한 비율입니다. 뽑는 횟수가 늘어날수록 점은 막대에 가까워집니다. 이것이 다시 나타난 큰 수의 법칙입니다. 확률분포는 값들의 장기적인 양상입니다.</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X, 가구당 자동차 수",
  },
  {
    kicker: '4.8', title: "확률변수의 평균과 표준편차", sub: "균형점, 그리고 그로부터의 전형적인 거리",
    body: `
      <p class="lede">확률변수의 <b>평균</b>(기댓값) μ<sub>X</sub>는 장기적인 평균값입니다. <b>표준편차</b> σ<sub>X</sub>는 값들이 그 평균에서 떨어진 전형적인 거리입니다.</p>
      <p>각 값에 그 확률을 가중치로 곱합니다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>평균은 히스토그램의 <b>균형점</b>(빨간 쐐기)입니다. X가 가질 수 있는 값일 필요는 없습니다. 자동차를 ${f(M.MU_X)}대 소유한 가구는 없습니다.</p>
      <p><b>상황에 맞게 해석하기.</b> “가구를 무작위로 많이 뽑으면, 가구당 평균 자동차 수는 약 ${f(M.MU_X)}대일 것이다.” “무작위로 뽑은 가구의 자동차 수는 보통 평균 ${f(M.MU_X)}대에서 약 ${f(M.SD_X)}대 정도 벗어난다.”</p>
      <p>분산은 σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}입니다. 지름길로 계산해도 같은 값이 나옵니다: Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}.</p>
      <p>축 아래의 검은 공은 지금까지 뽑은 가구들의 평균입니다. 이리저리 움직이다가 μ에 가까워집니다. 평균에 대한 큰 수의 법칙입니다.</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "균형점",
  },
  {
    kicker: '4.9', title: "확률변수의 결합", sub: "선형 변환: Y = a + bX",
    body: `
      <p class="lede">확률변수에 상수를 더하면 평균은 이동하고 퍼짐은 그대로입니다. 상수를 곱하면 평균과 퍼짐이 모두 그 상수배가 됩니다.</p>
      <p>룰렛을 한 번 돌립니다. 멈춘 숫자 X의 분포는 다음과 같습니다:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W}이고 σ<sub>X</sub> = ${M.SD_W}입니다. 참가비는 $${-W.a}이고, 상금은 숫자의 ${W.b}배 달러입니다. 순이익은 Y = ${W.b}X − ${-W.a}달러입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>그림은 이를 두 단계로 보여 줍니다. ${W.b}배를 하면 막대 사이의 간격이 ${W.b}배로 벌어지므로, 평균과 표준편차가 모두 3배가 됩니다. ${-W.a}을 빼면 모든 막대가 ${-W.a}만큼 내려가므로, 평균은 이동하지만 퍼짐은 그대로입니다. 어느 쪽도 막대의 높이는 바꾸지 않으므로 분포의 모양은 그대로입니다.</p>
      <p><b>상황에 맞게 해석하기.</b> 게임을 여러 번 하면 참가자는 평균적으로 한 게임에 $${f(-M.MU_G, 0)}를 잃습니다. X ≥ 3일 때만 돈을 땁니다: P(Y > 0) = ${f(M.P_WIN, 1)}.</p>
      <p>분산에는 <i>b</i><sup>2</sup>이 곱해집니다: σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}. 상수를 더하면 중심(평균, 중앙값, 사분위수)만 바뀌고, 상수를 곱하면 중심과 모든 퍼짐의 측도(표준편차, IQR, 범위)가 바뀝니다.</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "먼저 늘리고, 그다음 이동",
  },
  {
    kicker: '4.9', title: "확률변수의 합과 차", sub: "평균은 더해지고, 독립인 변수의 분산도 더해진다",
    body: `
      <p class="lede">합의 평균은 평균의 합입니다. 변수들이 독립이면, 합과 차의 분산은 모두 분산의 합입니다.</p>
      <p>룰렛을 돌리고(X, 앞 페이지의 변수) 공정한 주사위를 굴립니다(Y, 평균 ${M.MU_D}, 표준편차 ${f(M.SD_D, 3)}). 룰렛과 주사위는 독립입니다. 둘의 합 T = X + Y의 분포는 빨간색으로, 가능한 모든 결과 쌍을 더해서 구한 것입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>표준편차는 더해지지 않습니다. ${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)}는 너무 큽니다. 표준편차는 직각삼각형의 변처럼 합쳐집니다(그림 오른쪽).</p>
      <p><b>차.</b> D = Y − X의 평균은 ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)}이고, 분산은 여전히 σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>이므로 σ<sub>D</sub> = ${f(M.SD_DF, 3)}입니다. 확률적인 양을 빼면 변동성은 더해질 뿐, 결코 줄어들지 않습니다.</p>
      <p>평균의 법칙은 모든 확률변수에서 성립합니다. 분산의 법칙에는 <b>독립</b>이 필요합니다. 그리고 룰렛을 두 번 돌린 X<sub>1</sub> + X<sub>2</sub>는 2X와 다릅니다. 표준편차는 √2 σ<sub>X</sub>이지만, 2X의 표준편차는 2σ<sub>X</sub>입니다.</p>
      <p><b>정규 변수.</b> 독립인 정규 확률변수의 합이나 차는 정규분포를 따릅니다. 릴레이의 두 구간은 각각 N(${M.RUNW.mu1}, ${M.RUNW.sd1})와 N(${M.RUNW.mu2}, ${M.RUNW.sd2})분이 걸립니다. 전체 시간은 N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)})이고, √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}입니다. P(전체 < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}.</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "룰렛 한 번과 주사위 한 번",
  },
  {
    kicker: '4.10', title: "이항분포 입문", sub: "n번 시행에서 성공 횟수 세기",
    body: `
      <p class="lede"><b>이항확률변수</b>는 성공 확률이 모두 같은 독립시행을 정해진 횟수만큼 했을 때의 성공 횟수를 셉니다.</p>
      <p>네 가지 조건(<b>BINS</b>)을 확인하세요: <b>B</b>inary, 각 시행은 성공 또는 실패; <b>I</b>ndependent, 시행은 서로 독립; 시행 횟수 <b>N</b>umber, <i>n</i>이 고정; <b>S</b>ame, 모든 시행에서 성공 확률 <i>p</i>가 같음.</p>
      <p>보드에서 각 못은 한 번의 시행이고 “오른쪽”이 성공입니다: <i>n</i> = ${G.n}, <i>p</i> = ${G.p}. 오른쪽으로 간 횟수 X는 공이 들어간 칸입니다. ${M.GK}번 칸에 들어가려면, 공은 ${G.n}개의 못 중 ${M.GK}개에서 오른쪽으로 가야 합니다. 이런 경로 하나의 확률은 (1/2)<sup>${G.n}</sup>이고, 경로는 C(${G.n}, ${M.GK}) = ${M.PATHS_K}개입니다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>${M.GK}번 칸에는 ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)}의 공이 들어가야 하는데, 실제로는 ${M.COUNTS[M.GK]}가 들어갔습니다.</p>
      <p><b>상황에 맞게 해석하기.</b> 한 선수가 자유투를 ${f(100 * FT.p, 0)}% 성공시키고 ${FT.n}번 던집니다. 이 시도들은 독립으로 봅니다. 성공 횟수 X는 <i>n</i> = ${FT.n}, <i>p</i> = ${FT.p}인 이항분포를 따릅니다.</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}.<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}: “이상”은 여사건의 누적확률을 이용합니다.</p>
      <p>이항분포가 아닌 경우: 카드를 복원 없이 뽑는 경우(시행이 독립이 아님), 첫 앞면이 나올 때까지 동전을 던진 횟수를 세는 경우(<i>n</i>이 정해져 있지 않음: 4.12에서 다룹니다).</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "공 하나당 열 번 시행",
  },
  {
    kicker: '4.11', title: "이항분포의 모수", sub: "μ = np, σ = √(np(1 − p))",
    body: `      <p class="lede">이항분포는 두 모수 <i>n</i>과 <i>p</i>로 정해집니다. 평균과 표준편차는 이 두 값으로부터 구할 수 있습니다.</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>이 판에서는 μ = ${G.n}(${G.p}) = ${M.MU_B}이고 σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}입니다. 평균에서 1σ 이내에 있는 구간 ${MID.join(', ')}에 확률의 ${f(M.IN_1SD, 3)}가 들어 있습니다.</p>
      <p>이는 4.9의 규칙이 적용된 결과입니다. X는 ${G.n}번의 독립시행의 합이며, 각 시행은 확률 <i>p</i>로 1, 그렇지 않으면 0의 값을 가집니다. 한 번의 시행은 평균이 <i>p</i>이고 분산이 <i>p</i>(1 − <i>p</i>)입니다. 평균은 더해지고, 분산도 더해집니다.</p>
      <p><b>상황 속에서.</b> 자유투의 경우 μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)}이고 σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}입니다. “자유투 ${FT.n}개씩을 여러 세트 던지면 평균적으로 ${f(M.FT_MU, 0)}개를 성공하고, 성공 개수는 보통 ${f(M.FT_MU, 0)}에서 약 ${f(M.FT_SD, 2)}만큼 벗어난다.”</p>
      <p><b>모양.</b> <i>p</i> = 0.5이면 분포는 대칭입니다. <i>p</i>가 0이나 1에 가까우면 치우치며, <i>n</i>이 커질수록 덜 치우칩니다. <i>np</i> ≥ 10이고 <i>n</i>(1 − <i>p</i>) ≥ 10이면 정규분포에 가까워지며, 이는 5단원에서 사용합니다.</p>
      <p><b>10% 조건.</b> 비복원추출에서는 시행들이 서로 종속입니다. 표본이 모집단의 10% 이하이면 종속성이 미미하여 이항 모형을 그대로 쓸 수 있습니다.</p>`,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "중심과 퍼짐",
  },
  {
    kicker: '4.12', title: "기하분포", sub: "첫 성공까지의 시행",
    body: `      <p class="lede"><b>기하확률변수</b>는 성공 확률이 같은 독립시행에서 첫 번째 성공까지(그 시행 포함)의 시행 횟수를 나타냅니다.</p>
      <p>어떤 시리얼 브랜드는 상자의 ${f(100 * P.p, 0)}%에 경품을 넣습니다. 경품이 나올 때까지 상자를 하나씩 열고, X는 연 상자의 수입니다. 시행 횟수가 정해져 있지 않으므로 X는 이항분포를 따르지 않습니다. <i>x</i>번째 시행에서 처음 성공하려면(<i>x</i> = 1, 2, 3, …) 앞의 <i>x</i> − 1번은 모두 실패해야 합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>각 막대는 바로 앞 막대의 ${f(1 - P.p, 1)}배이므로 분포는 항상 오른쪽으로 치우치고, 가장 가능성이 높은 값은 항상 1입니다.</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(처음 ${M.G_K}개에 경품 없음) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}.<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}: 처음 다섯 상자가 모두 실패한 경우입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>상황 속에서.</b> “이를 여러 번 반복하면 경품을 찾는 데 평균 ${f(M.MU_GE, 0)}개의 상자가 필요하다.” 그림은 시행을 차례로 보여 줍니다. 빨간 상자가 나올 때까지 상자가 열리고, 공이 그 시행의 X를 표시합니다.</p>`,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "첫 상품이 나올 때까지",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `공정한 동전을 쉰 번 던진 결과를 각 줄을 따라 읽습니다. 검은색은 앞면, 흰색은 뒷면입니다.`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `실제 던지기에서 가장 긴 연속: 뒷면 ${M.REAL_RUN.len}번 연속. 시뮬레이션에서 공정한 동전 50번 던지기 세트의 ${f(100 * M.P_GE_REAL, 0)}%가 이 정도 이상으로 긴 연속을 가집니다.`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `사람이 쓴 쉰 번의 “던지기”. 너무 자주 바뀌고 ${M.INV_RUN.len}번(파란색)보다 길게 이어진 적이 없습니다. 실제 동전은 그렇게 말끔하지 않습니다.`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["최장 연속", `${M.INV_RUN.len}`]] },
  simruns: { text: `공정한 동전 50번 던지기를 ${M.RUNS.sims.toLocaleString('en-US')}세트 시뮬레이션했을 때 각 세트의 가장 긴 연속입니다. 선은 실제 수열(빨간색)과 지어낸 수열(파란색)을 나타냅니다.`, facts: () => [["최장 연속 ≥ 5", f(M.P_GE5, 3)], [`가장 긴 연속 ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "시행 1에서 매 던지기 후 6이 나온 비율입니다. 초반에는 한 번의 던지기가 크게 영향을 주지만, 나중에는 거의 영향을 주지 않습니다.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "다른 세 번의 시행입니다. 처음에는 각자 다르게 움직이지만 모두 1/6에 가까워집니다.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "6이 나올 확률 1/6입니다. 장기적인 비율은 여기에 수렴하지만, 짧은 시행이 그럴 필요는 없습니다.", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "시행 1에서 지금까지 각 눈이 나온 횟수를 던진 횟수에 대한 비율로 나타낸 것입니다. 여섯 개 모두 1/6로 향합니다.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "합이 7인 여섯 가지 결과입니다. 36가지는 모두 같은 가능성을 가지므로 P(합이 7) = 6/36입니다.", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "여사건: 합이 7이 아닌 모든 결과입니다.", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "주사위 두 개를 한 번 던지면 36가지 결과 중 하나가 무작위로 나옵니다. 여러 번 던지면 그중 1/6이 합 7입니다.", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["지금까지 나온 7의 수", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "한 명의 기증자에 대한 표본공간입니다. 그 넓이가 확률 1을 나타내며, 다트는 그 안 아무 곳에나 무작위로 떨어집니다.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["A에 속함", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["B에 속함", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "A형과 B형입니다. 두 원은 겹치는 넓이가 없습니다. 기증자는 둘 다일 수 없으므로 P(A ∩ B) = 0이고 P(A ∪ B) = P(A) + P(B)입니다.", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "한 명의 학생에 대한 표본공간입니다. 다트는 떨어진 위치에 따라 색이 다릅니다. 파란색은 S만, 검은색은 B만, 빨간색은 둘 다입니다.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["둘 다에 속함", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics(파란색)와 AP Biology(회색)이며, 넓이는 비율에 맞게 그렸습니다.", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "두 과목을 모두 듣는 학생입니다. P(S) + P(B)는 이들을 두 번 세므로, 덧셈 법칙에서 P(S ∩ B)를 한 번 뺍니다.", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `이원분할표의 도수입니다. 운전자 ${M.TOT}명을 연령대(축을 따라)와 문자 메시지 사용 여부(파란색은 사용, 회색은 미사용)로 나눴습니다.`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "16–24세 행만 따로 비율로 나타낸 것입니다. 운전자가 16–24세라는 조건이 주어지면 표본공간은 이 120명뿐입니다.", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "다른 행만 따로 나타낸 것입니다. 운전자가 25세 이상이라는 조건이 주어진 경우입니다.", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "각 가지에는 확률이 있고, 두 번째 단계의 확률은 앞 가지에 대한 조건부확률입니다. 경로를 따라 곱하세요.", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "양성 검사 결과로 끝나는 두 잎입니다. 진양성(빨간색)과 위양성(파란색)입니다.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["참양성", `${c[0]}`], ["거짓양성", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "음성 검사 결과로 끝나는 두 잎입니다.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["질환 있음, −", `${c[1]}`], ["질환 없음, −", `${c[3]}`]]; } },
  people: { text: "사람들을 한 명씩 나무 그림 아래로 보냅니다. 각 가지는 그 확률에 따라 무작위로 선택됩니다.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "X의 확률분포입니다. 값마다 막대 하나이고 높이가 확률입니다. 높이의 합은 1입니다.", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "누적확률 P(X ≤ x)입니다. 각 막대의 높이만큼 올라가는 계단 모양이며 1에서 끝납니다.", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "무작위로 뽑은 가구에서 지금까지 자동차 대수별 비율입니다. 뽑는 횟수가 늘수록 점들이 막대에 가까워집니다.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`${D.x[i]}인 비율`, f(v, 3)])]; } },
  balance: { text: "평균은 균형점입니다. 히스토그램이 쐐기 위에서 균형을 이룹니다. 공은 지금까지 뽑은 값들의 평균입니다.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["추출값의 평균", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "평균의 양쪽으로 표준편차 하나만큼입니다.", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "변환 전의 X, 즉 돌려서 나온 수입니다. 값은 1에서 4입니다.", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "변환 후의 같은 막대입니다. 3을 곱하면 퍼지고, 7을 빼면 옮겨집니다. 높이는 변하지 않습니다.", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["현재 평균", f(M.morph(M.MU_W, ph))], ["현재 표준편차", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X, 룰렛.", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y, 공정한 주사위: 각 면 1/6.", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "(돌린 수, 던진 수) 24가지 쌍 전체로 구한 X + Y의 분포입니다. 합이 같은 쌍들의 확률을 더한 것입니다.", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "분산은 더해지므로 표준편차는 직각삼각형의 두 변과 빗변이 됩니다.", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "한 번의 게임입니다. 돌린 수, 던진 수, 그 합이 각각의 분포 위에 표시됩니다.", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `핀이 ${G.n}줄 있습니다. 각 줄에서 공은 이전과 상관없이 확률 ${G.p}로 오른쪽으로 갑니다. 독립시행이 ${G.n}번입니다.`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "각 공의 칸이 X, 즉 오른쪽으로 간 횟수입니다. 공 하나는 예측할 수 없지만 쌓인 더미는 예측할 수 있습니다.", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `각 칸의 기댓값입니다. ${G.balls} × P(X = k)입니다. 쌓인 더미는 이 값 주위에 흩어집니다.`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `n = ${G.n}, p = ${G.p}인 이항분포: P(X = k) = C(${G.n}, k)(0.5)¹⁰.`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}): 핀을 지나는 같은 가능성의 ${2 ** G.n}개 경로 중 ${M.PATHS_K}개가 ${M.GK}번 칸에서 끝납니다.`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "평균 np(빨간색)와 그 양쪽으로 표준편차 하나만큼입니다.", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `p = ${P.p}일 때 P(X = x) = (1 − p)^(x−1) p입니다. 각 막대는 바로 앞 막대의 ${1 - P.p}배이며, 끝없이 이어지면서 작아집니다.`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "평균 1/p입니다. 여러 번 반복했을 때 첫 경품까지 열어야 하는 상자 수의 평균입니다.", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "한 번의 시행입니다. 첫 경품이 나올 때까지 상자를 차례로 엽니다. (상자가 15개를 넘는 시행은 그림에서 제외했습니다.)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["열어 본 상자", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};
