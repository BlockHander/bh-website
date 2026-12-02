// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: "13장 · IB 컴퓨터 과학 HL", title: "기계 학습 모델", sub: "데이터 준비, 모델 선택, 모델 평가",
    body: `
      <p class="lede">모델은 학습하는 데이터와 그것을 맞추는 방법만큼만 좋습니다. 이 단원에서는 둘을 모두 뜯어 봅니다. 원시 데이터를 어떻게 정리하고 척도를 맞추는지, 그리고 주요 모델 계열이 실제로 어떻게 답을 계산하는지를 다룹니다.</p>
      <p>그림은 아주 작은 신경망입니다. 입력 두 개, 은닉 뉴런 두 개, 출력 하나가 있습니다. 신호는 가중치가 있는 연결을 따라 앞으로 전달되고, 은닉 뉴런 하나는 발화하고 하나는 잠잠합니다. 이 단원이 끝날 때쯤이면 그 전달 과정을 손으로 직접 계산할 수 있습니다.</p>
      <p>이 단원은 IB Computer Science A4.2와 A4.3(HL)을 위한 것으로, 데이터 전처리와 회귀에서 유전 알고리즘까지의 머신 러닝 접근법을 다룹니다. 모든 데이터 집합은 가상이며 계산기로 확인할 수 있을 만큼 작습니다. 코드는 Python으로 쓰고, 다른 점이 있으면 Java를 덧붙입니다.</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "앞으로 전달되는 신호",
  },
  {
    kicker: "A4.2 · IB 컴퓨터 과학 HL", title: "데이터 정제", sub: "쓰레기가 들어가면 쓰레기가 나옵니다",
    body: `
      <p class="lede">실제 데이터에는 오류가 섞여 있습니다. <b>데이터 정제</b>는 학습하기 전에 오류를 찾아 고치는 일입니다. 모델은 실수까지 포함해 데이터에 있는 것을 그대로 배우기 때문입니다.</p>
      <p>그림의 설문 ${M.RAW.length}행에는 흔한 문제 네 가지가 있으며, 네 가지 규칙을 차례로 적용해 고칩니다.</p>
      <ol><li><b>중복</b>: 4행은 1행을 그대로 되풀이하므로 Ana를 두 번 세게 됩니다. 제거합니다.</li>
        <li><b>일관되지 않은 단위</b>: Ben의 키 1.72는 미터 단위이고, 나머지 키는 모두 센티미터입니다. ${C.rows[1].h}(으)로 바꿉니다.</li>
        <li><b>불가능한 값(이상치)</b>: Dee의 나이 160은 입력 오류입니다. 확인을 위해 그 행을 제거합니다. 실제 나이를 짐작하면 데이터를 지어내는 셈입니다.</li>
        <li><b>결측값</b>: Cai의 나이가 비어 있습니다. 유효한 나이의 평균, (${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}으로 채웁니다. 이것이 <b>대치</b>이며, 다른 방법은 그 행을 버리는 것입니다.</li></ol>
      <p>결과는 ${C.out.length}행이며, ${C.dropped}행이 제거되고 ${C.fixed}행이 고쳐졌습니다. 그 밖의 정제 단계로는 일관되지 않은 텍스트(“NY”, “New York”) 고치기, 관련 없는 필드 제거, 레이블이 맞는지 확인하기가 있습니다.</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "네 가지 규칙, 여섯 행",
  },
  {
    kicker: "A4.2 · IB 컴퓨터 과학 HL", title: "정규화와 표준화", sub: "특징을 같은 척도에 맞추기",
    body: `
      <p class="lede">단위가 다른 특징은 범위가 매우 다릅니다. 많은 알고리즘(k-NN, k-평균, 신경망, 경사 하강법)은 큰 수를 큰 영향으로 취급하므로, 먼저 특징의 척도를 다시 맞춥니다.</p>
      <p><b>최소–최대 정규화</b>는 가장 작은 값을 0, 가장 큰 값을 1로 옮깁니다. x′ = (x − min) ÷ (max − min). 정제한 키 ${S.h.join(', ')} cm에서 최솟값은 ${S.min}, 최댓값은 ${S.max}이므로, Ana의 165는 (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}이 됩니다.</p>
      <p><b>표준화</b>는 각 특징의 평균을 0, 표준편차를 1로 만듭니다. z = (x − 평균) ÷ σ. 여기서 평균은 ${f2(S.mean)}, σ = ${f3(S.sd)}(모집단)이므로 Ana의 z 점수는 (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}입니다.</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>최소–최대는 범위를 고정하지만 이상치 하나가 나머지를 모두 한쪽으로 몰아넣습니다. 표준화는 이상치에 더 잘 대처합니다. 최솟값, 최댓값, 평균, σ는 <i>학습</i> 데이터에서만 계산하고, 같은 값을 테스트 데이터에 적용합니다.</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "키 데이터 하나, 세 가지 척도",
  },
  {
    kicker: "A4.2 · IB 컴퓨터 과학 HL", title: "특징 선택과 차원 축소", sub: "더 적고 더 좋은 입력",
    body: `
      <p class="lede">특징이 많다고 언제나 좋은 것은 아닙니다. 관련 없는 특징은 잡음을 더하고, 차원이 하나 늘 때마다 채우는 데 더 많은 데이터가 필요합니다. 이를 <b>차원의 저주</b>라고 합니다.</p>
      <p><b>특징 선택</b>은 원래 특징의 일부를 남깁니다. 레이블과 상관이 있거나, 없애면 정확도가 가장 적게 떨어지는 특징입니다. 남은 특징은 의미를 그대로 지니므로 모델을 설명할 수 있습니다.</p>
      <p><b>차원 축소</b>는 기존 특징으로 새 특징을 만듭니다. <b>주성분 분석</b>(PCA)은 데이터가 가장 크게 변하는 방향을 찾습니다. 그림의 점 ${P.pts.length}개는 강한 상관을 보이며, 첫 번째 주성분은 ${f1(P.deg)}° 방향을 가리키고 전체 분산 ${f3(P.l1 + P.l2)}의 ${f3(P.l1)}를 담습니다. <b>${pc(P.kept)}</b>. 각 점을 그 축 위의 위치(${mn(f2(P.score[0]))}에서 ${f2(P.score[P.score.length - 1])}까지)로 바꾸면 특징 두 개가 하나가 되고, 잉크로 그린 짧은 거리만 잃습니다.</p>
      <p>대가도 있습니다. 주성분은 여러 특징이 섞인 것이라서 “공부한 시간”보다 설명하기 어렵습니다.</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "두 특징을 한 축으로",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "선형 회귀", sub: "직선과 그 직선이 설명하는 정도",
    body: `
      <p class="lede"><b>선형 회귀</b>는 직선 y = a + b·x로 수를 예측하며, <b>잔차</b>(실제값 − 예측값)의 제곱합이 가능한 한 작아지도록 직선을 고릅니다. 이것이 최소제곱법입니다.</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>이 데이터에서 b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)}이고 a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}입니다. 한 시간을 더 공부할 때마다 약 ${f1(R.b)}점이 더해집니다.</p>
      <p>직선은 얼마나 좋을까요? 직선의 제곱 오차를 매번 평균만 예측했을 때의 제곱 오차와 비교합니다. <b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>이며, 직선이 점수 변동의 ${pc(R.r2)}를 설명합니다. <b>평균제곱오차</b>는 ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}입니다.</p>
      <p>학습 데이터에서 r²가 1에 가깝다는 것만으로는 충분하지 않습니다. 테스트 세트에서의 오차를 확인하고, 직선은 데이터가 아무리 많아도 곡선 관계를 맞출 수 없다는 점을 기억하세요.</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "평균에 대한 잔차",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "k-최근접 이웃", sub: "그리고 척도 조정이 답을 바꾸는 이유",
    body: `
      <p class="lede"><b>k-NN</b>은 가장 가까운 학습 예시 k개의 다수 레이블로 새 예시를 분류합니다. 학습 단계가 없으며(<b>게으른 학습기</b>), 모든 일이 거리를 재는 데 있으므로 각 특징의 척도가 중요합니다.</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>새 고객은 ${K.q[0]}세이고 소득은 ${money(K.q[1])}입니다. k = 1이고 원래 특징을 쓰면 소득이 지배합니다. ${K.names[K.nRaw]}은(는) ${K.train[K.nRaw][0]}세인데도 가장 가까운 것은 약 ${money(Math.round(K.raw[K.nRaw]))} 떨어진 ${K.names[K.nRaw]}입니다. 예측: ${K.lab[K.train[K.nRaw][2]]}.</p>
      <p>학습 데이터에서 각 특징에 최소–최대 척도 조정을 한 뒤 새 고객은 (${f3(K.qs[0])}, ${f3(K.qs[1])})에 있고 거리는 ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}입니다. 이제 가장 가까운 것은 ${K.names[K.nSc]}이며, 예측은 <b>${K.lab[K.train[K.nSc][2]]}</b>입니다.</p>
      <p>k는 시험해 보며 고릅니다. k = 1은 잡음을 따라가고, 큰 k는 실제 경계를 흐립니다. 홀수 k는 두 부류 사이의 동점을 피합니다.</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "척도 조정 전과 후",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "결정 트리", sub: "불순도로 고른 질문",
    body: `
      <p class="lede"><b>의사결정나무</b>는 특징에 대한 예/아니요 질문을 마디마다 하나씩 던져, 답을 주는 잎에 이를 때까지 분류합니다. 읽고 설명하기 쉽습니다.</p>
      <p>질문을 고르기 위해 알고리즘은 각 집단이 얼마나 섞여 있을지를 재며, 이를 <b>지니 불순도</b> = 1 − Σ p²로 나타냅니다. p는 각 부류의 비율이며, 순수한 집단은 0, 두 부류가 50/50이면 0.5입니다.</p>
      <p>학생 ${T.rows.length}명 중 ${T.pass}명이 합격하고 ${T.rows.length - T.pass}명이 불합격했습니다. 뿌리의 지니 = 1 − 0.6² − 0.4² = ${f2(T.root)}입니다.</p>
      <ul><li><b>${T.feats[0]}?</b> 예: 학생 ${sp[0].y.length}명, 지니 ${f3(sp[0].gy)}. 아니요: ${sp[0].n.length}, 지니 ${f3(sp[0].gn)}. 가중 평균: ${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>.</li>
        <li><b>${T.feats[1]}?</b> 예: ${sp[1].y.length}, 지니 ${f3(sp[1].gy)}. 아니요: ${sp[1].n.length}, 지니 ${f3(sp[1].gn)}. 가중 평균: <b>${f3(sp[1].w)}</b>.</li></ul>
      <p>가중 불순도가 더 낮은 쪽이 이깁니다. 뿌리는 “${T.feats[T.best]}?”라고 묻습니다. 각 잎은 다수 쪽을 예측하며, 학습 학생 ${T.rows.length}명 중 ${T.right}명을 맞힙니다. 모든 잎이 순수해질 때까지 나무를 키우면 잡음까지 맞추게 되므로(과적합), 나무는 깊이를 제한하거나 가지치기를 합니다.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "학생 열 명, 질문 하나",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "k-평균 군집화", sub: "할당하고, 옮기고, 반복합니다",
    body: `
      <p class="lede"><b>k-평균</b>은 비지도 학습입니다. 레이블 없는 점들과 수 k가 주어지면 k개의 무리를 찾습니다.</p>
      <ol><li>중심(센트로이드) k개를 놓습니다(여기서는 일부러 나쁘게, (${Km.c0[0].join(', ')})과 (${Km.c0[1].join(', ')})에 놓습니다).</li>
        <li>각 점을 가장 가까운 중심에 <b>배정</b>합니다.</li>
        <li><b>갱신</b>: 각 중심을 자기 점들의 평균으로 옮깁니다.</li>
        <li>배정이 더 이상 바뀌지 않을 때까지 되풀이합니다.</li></ol>
      ${tbl(['iteration', "중심 1", "중심 2", "제곱 거리의 합"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>첫 갱신 뒤 중심 2는 두 무리 사이에 놓입니다. 한 번 더 하면 둘이 갈라지고, 세 번째 배정에서는 아무것도 바뀌지 않으므로 멈춥니다. 제곱 거리의 합은 매 회 줄어듭니다.</p>
      <p>k-평균은 k를 미리 알아야 하고(여러 값을 시도해서 오차에서 “꺾이는 지점”을 찾습니다), 처음 중심에 좌우되며, 특징의 척도를 맞춰야 합니다.</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "군집을 찾아가는 중심",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "분류기 평가하기", sub: "정확도만으로는 부족합니다",
    body: `
      <p class="lede">${Cm.n}명에게 선별 검사를 하는데, 그중 ${Cm.pos}명이 해당 질환을 가지고 있습니다. <b>오차 행렬</b>은 실제 부류와 예측한 부류의 조합마다 개수를 셉니다.</p>
      ${tbl(['', "예측 +", "예측 −"], [["실제 +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["실제 −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>정확도</b> = (TP + TN) ÷ 전체 = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}.</li>
        <li><b>정밀도</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}: 양성으로 표시된 사람 가운데 실제로 질환이 있는 비율.</li>
        <li><b>재현율</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}: 질환이 있는 사람 가운데 찾아낸 비율.</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}, 둘의 균형을 맞춘 수 하나.</li></ul>
      <p>함정이 있습니다. 모든 사람에게 <i>아니요</i>라고 말하는 “모델”은 정확도가 ${pc(Cm.lazy)}로 이 검사보다 좋지만, 아무도 찾아내지 못합니다. 부류가 불균형할 때는 정밀도와 재현율을 봅니다. 어느 쪽이 더 중요한지는 각 오류의 비용에 달려 있습니다. 질병을 놓치는 것(FN)과 오경보(FP) 중 무엇이 더 큰지에 따라 다릅니다.</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "분류된 백 명",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "퍼셉트론", sub: "실수에서 배우는 뉴런",
    body: `
      <p class="lede"><b>퍼셉트론</b>은 입력의 가중합에 편향을 더해, 합이 양수이면 1, 아니면 0을 출력합니다(계단 <b>활성화</b>). 결정 경계 w₁x₁ + w₂x₂ + b = 0은 직선입니다.</p>
      <p>퍼셉트론은 오류를 고치며 배웁니다. 예시마다 출력 y가 틀렸으면 모든 가중치가 학습률 × (목표 − y) × 입력만큼 움직입니다.</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>가중치가 0인 상태에서 AND를 학습하면, 첫 오류는 출력이 0인 (1, 1)이며 모든 가중치가 0.1 올라갑니다. ${Pe.epochs}번 훑으며 ${Pe.updates}번 갱신한 뒤 w = (${Pe.w.join(', ')}), b = ${mn(Pe.b)}이면 네 입력을 모두 분류합니다. 합이 양수인 것은 (1, 1)뿐이며 ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}입니다.</p>
      <p>퍼셉트론 하나는 직선으로 가를 수 있는 부류만 가를 수 있습니다. XOR(입력 중 정확히 하나가 1일 때 1)은 이렇게 가를 수 없으며, 은닉층이 필요합니다.</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "오차 때문에 움직이는 경계",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "신경망", sub: "층, 가중치, 활성화",
    body: `
      <p class="lede"><b>신경망</b>은 뉴런을 층으로 쌓습니다. <b>입력층</b>, 하나 이상의 <b>은닉층</b>, <b>출력층</b>이 있습니다. 각 뉴런은 z = Σ wᵢxᵢ + b를 계산하고 <b>활성화 함수</b>를 거칩니다.</p>
      <p>활성화는 신경망이 곡선을 맞출 수 있게 하는 굽힘을 더해 줍니다. 은닉층에서는 <b>ReLU</b>(z) = max(0, z)를 쓰고, <b>시그모이드</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>)는 출력을 0–1로 눌러 확률로 읽게 합니다. 활성화가 없으면 층이 몇 개이든 직선 하나로 합쳐집니다.</p>
      <p>입력 (${N.x.join(', ')})에 대한 순전파는 다음과 같습니다.</p>
      <ul><li>은닉 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}. ReLU를 거치면 ${N.h[0]}.</li>
        <li>은닉 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}. ReLU를 거치면 ${N.h[1]}이며, 잠잠한 상태입니다.</li>
        <li>출력: ${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}. σ(${N.z2}) = <b>${f3(N.y)}</b>.</li></ul>
      <p>이 신경망의 매개변수는 ${2 * 2 + 2 + 2 + 1}개입니다(가중치 6개, 편향 3개). 큰 신경망은 수십억 개를 가집니다. “딥”러닝은 은닉층이 많다는 뜻입니다.</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "손으로 계산하는 순전파",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "경사 하강법과 역전파", sub: "신경망이 학습하는 방법",
    body: `
      <p class="lede">학습은 <b>손실</b>(학습 데이터에서의 오차)이 작아지는 가중치를 고르는 일입니다. <b>경사 하강법</b>은 이를 한 걸음씩 해 나갑니다. 각 가중치에 대한 손실의 기울기를 구하고, 가중치를 내리막 쪽으로 조금 옮깁니다.</p>
      <p>가중치 하나, 손실 L(w) = (w − 3)² + 1, 기울기 2(w − 3), 학습률 ${G.lr}, 시작은 w = ${mn(G.w0)}입니다.</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>첫 걸음: 기울기 2(−1 − 3) = −8이므로 w = −1 − ${G.lr} × (−8) = ${G.ws[1]}입니다. 최솟값 근처에서 기울기가 완만해지면 걸음도 줄어듭니다. 학습률이 너무 크면 지나쳐 버립니다. 1.1이면 w는 ${G.big.map(mn).join(' → ')}로 가며 발산합니다.</p>
      <p><b>역전파</b>는 신경망의 모든 가중치에 대한 기울기를 한꺼번에 구합니다. 순전파 뒤에 출력 오차를 층마다 거꾸로 전달하고, 연쇄 법칙으로 각 가중치가 책임질 몫을 구한 다음, 모든 가중치가 경사 하강 한 걸음씩 움직입니다. 학습 데이터를 여러 <b>에포크</b> 되풀이하면 손실이 낮아집니다.</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "손실 곡선을 따라 내려가는 걸음",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "합성곱 신경망", sub: "이미지에서 특징을 찾는 필터",
    body: `
      <p class="lede">사진 한 장에는 수백만 개의 픽셀이 있어서, 모든 픽셀을 모든 뉴런에 연결하면 수십억 개의 가중치가 필요합니다. 그 대신 <b>합성곱 신경망</b>(CNN)은 작은 필터(<b>커널</b>)를 이미지 위로 밀며, 같은 몇 개의 가중치를 곳곳에서 다시 씁니다.</p>
      <p>그림의 3 × 3 커널은 왼쪽 열이 −1, 오른쪽 열이 +1입니다. 이미지가 왼쪽에서 오른쪽으로 밝아지는 곳, 곧 세로 경계에서 반응합니다. 첫 창에서는 합이 ${Cn.fm[0][0]}입니다(0이 아닌 유일한 픽셀인 1이 +1 아래에 있습니다). 한 열 오른쪽에서는 경계에 걸쳐 ${Cn.fm[0][1]}이 됩니다.</p>
      <ul><li><b>합성곱</b>: 창 위치 16개가 4 × 4 <b>특징 맵</b>을 이루고, 그다음 ReLU를 거칩니다.</li>
        <li><b>풀링</b>: 2 × 2 최대 풀링은 블록마다 가장 큰 값(${Cn.pool.flat().join(', ')})만 남겨 맵을 줄이고 작은 이동을 견딥니다.</li>
        <li>마지막의 <b>완전 연결층</b>은 최종 특징 맵을 부류 점수로 바꿉니다.</li></ul>
      <p>커널은 사람이 설계하지 않습니다. 역전파로 학습되는 가중치입니다. 앞쪽 층은 경계를 배우고, 뒤쪽 층은 그것을 합쳐 모양과 물체를 배웁니다. CNN은 이미지 인식, 의료 영상, 자율 주행의 인지를 뒷받침합니다.</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "커널이 찾아낸 가장자리",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "강화 학습", sub: "에이전트, 보상, 정책",
    body: `
      <p class="lede"><b>강화 학습</b>에서는 <b>에이전트</b>가 <b>환경</b> 속에서 <b>상태</b>를 옮겨 다니며 <b>보상</b>을 받습니다. 아무도 정답을 주지 않으며, 에이전트는 시간이 지나며 가장 많은 보상을 얻는 <b>정책</b>(각 상태에서 어떤 행동을 할지)을 배웁니다.</p>
      <p><b>Q-러닝</b>은 표 Q(s, a)를 유지합니다. 상태 s에서 행동 a를 했을 때 기대되는 미래 보상입니다. 한 걸음마다 그 칸을 보상에 다음 상태의 할인된 최고 가치를 더한 값 쪽으로 조금 옮깁니다.</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>여기서 α = ${Q.a}, γ = ${Q.g}이고 칸 ${Q.goal}에 닿으면 ${Q.r}을 받습니다. 에피소드 1: Q(2, right) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}. 에피소드 2: Q(1, right) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}. 가치는 에피소드마다 한 칸씩 거꾸로 퍼지며, ${Q.episodes}번의 에피소드 뒤에는 Q(·, right) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}입니다.</p>
      <p>탐욕 정책은 각 상태에서 더 큰 Q를 고릅니다. 모든 곳에서 오른쪽입니다. 실제 에이전트는 <b>탐색</b>(행동을 시도하기)과 <b>활용</b>(아는 것을 쓰기)의 균형을 맞추며, 예를 들어 일정 비율 ε만큼은 무작위로 행동합니다.</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "보상에서 거꾸로 퍼지는 가치",
  },
  {
    kicker: "A4.3 · IB 컴퓨터 과학 HL", title: "유전 알고리즘", sub: "선택, 교차, 돌연변이로 탐색하기",
    body: `
      <p class="lede"><b>유전 알고리즘</b>은 진화를 흉내 내어 좋은 해를 찾습니다. 후보 해를 부호화하고(여기서는 ${Ga.bits}비트 문자열), <b>적합도 함수</b>(여기서는 단순히 1의 개수이며 최고는 ${Ga.bits})로 점수를 매깁니다.</p>
      <ol><li><b>선택</b>: 적합한 개체일수록 부모가 될 가능성이 높습니다(여기서는 무작위로 뽑은 둘 중 더 적합한 것).</li>
        <li><b>교차</b>: 자식은 한 부모의 앞부분과 다른 부모의 뒷부분을 가집니다. ${bits(Ga.ex.p1)}과(와) ${bits(Ga.ex.p2)}을(를) ${Ga.ex.cut}번째 비트 뒤에서 자르면 ${bits(Ga.ex.child)}이(가) 됩니다.</li>
        <li><b>돌연변이</b>: 각 비트가 작은 확률(1/${Ga.bits})로 뒤집혀 다양성을 더합니다. 여기서는 ${Ga.ex.flips.map(i => i + 1).join(' and ')}번째 비트가 뒤집혀 ${bits(Ga.ex.mut)}이 되고 적합도는 ${Ga.fit(Ga.ex.mut)}입니다.</li>
        <li>새로운 <b>세대</b>로 되풀이하며, 가장 좋은 개체는 남겨 둡니다(엘리트주의).</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>유전 알고리즘은 탐색 공간이 아주 크고 따라갈 기울기가 없는 문제(시간표, 경로, 설계)에 알맞습니다. 좋은 답을 주지만 최선이라고 보장하지는 못하며, 잘 고른 적합도 함수에 의존합니다.</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "진화하는 개체군",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "뉴런: 각 뉴런은 가중 입력을 더하고 활성화를 적용합니다.", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "연결: 각 연결은 실어 나르는 값에 자기 가중치를 곱합니다.", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "입력된 그대로의 설문 행, 정제 전과 후.", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "순서대로 적용되는 정제 규칙.", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "센티미터 단위의 키.", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "최소–최대: (x − min) ÷ (max − min).", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "z 점수: (x − mean) ÷ σ.", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "상관된 특징 두 개를 가진 점 여덟 개.", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "첫 번째 주성분: 분산이 가장 큰 방향.", facts: () => [['angle', `${f1(P.deg)}°`], ["유지된 분산", pc(P.kept)]] },
  pproj: { text: "각 점을 수 하나로 바꾼 것: 축 위의 위치.", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "연습 시간과 시험 점수.", facts: () => [['students', R.x.length], ["평균 점수", f2(R.my)]] },
  rline: { text: "최소 제곱선.", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "잔차(빨간색)와 평균에서의 편차(파란색).", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "학습용 고객, 각 특징을 0–1로 조정한 것.", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "분류할 고객.", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "가장 가까운 이웃이 결정합니다(k = 1).", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "가중 지니 불순도가 가장 낮은 질문.", facts: () => [["루트 지니", f2(T.root)], ["분할 후", f3(sp[T.best].w)]] },
  tleaves: { text: "잎: 각 잎은 다수 부류를 예측합니다.", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "나무를 따라 내려보낸 학습 학생들.", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "레이블 없는 점들, 가장 가까운 중심에 따라 색을 입힘.", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "중심: 각 중심은 자기 점들의 평균으로 옮겨 갑니다.", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "예측 클래스별 실제 클래스.", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "검사받은 사람들: 빨간색은 질환이 있는 사람.", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "네 개의 AND 예시.", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "w1·x1 + w2·x2 + b = 0인 곳.", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "입력 (1, 2)에 대한 뉴런과 그 값.", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "각 연결의 가중치.", facts: () => [["입력 → 은닉", N.W1.flat().map(mn).join(', ')], ["은닉 → 출력", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "가중치 값마다의 손실.", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "현재 가중치, 내리막을 따라 이동 중.", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "6 × 6 회색조 이미지: 낮은 값은 어둡고, 높은 값은 밝습니다.", facts: () => [['pixels', 36]] },
  cker: { text: "커널: 그 아래의 픽셀 9개에 가중치를 곱해 더합니다.", facts: () => [['weights', "각 행의 −1 0 +1"]] },
  cfm: { text: "특징 맵: 경계가 있는 곳에서 큽니다.", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "2 × 2 최대 풀링.", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "복도: 상태 0에서 3까지.", facts: () => [["목표 지점의 보상", Q.r]] },
  rlagent: { text: "오른쪽으로 움직이며 탐색하는 에이전트.", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "지금까지 학습한 Q(s, right).", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "개체군: 각 행이 후보 비트 문자열.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "적합도: 1 비트의 개수.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
