// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), f4 = x => x.toFixed(4), pc = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const big = n => n.toLocaleString('en-US');
const ph = "<i>p̂</i>", p0 = "<i>p</i><sub>0</sub>", H0 = "H<sub>0</sub>", Ha = "H<sub>a</sub>";
const S = M.SIM, W = M.WHY, Bk = M.BIKE, T = M.TEST, Z = M.SIZE, P = M.POWER, D = M.DIFF, F = M.FLU;
const BI = M.BIG_CI, SM = M.SMALL_CI;
const zs = f3(M.ZS), zs90 = f3(M.zStar(0.90)), zs99 = f3(M.zStar(0.99));
const ci = (lo, hi) => `(${f3(lo)}, ${f3(hi)})`;
const NBIG = Bk.n * M.WIDTH.big, ME4 = M.meAt(0.95, NBIG);
const PW = P.ns.map(n => M.powerOf(n)), PW10 = M.powerOf(P.n0, P.alpha2), PWN = M.powerOf(P.n0);
const zLow = M.zCrit(T.alphaLow), zA = M.zCrit(T.alpha);

export const PAGES = [
  {
    kicker: "6단원", title: "비율에 대한 추론", sub: "p에 대한 구간과 검정",
    body: `
      <p class="lede">표본비율은 모비율을 추정합니다. 추론은 그 추정을 얼마나 믿을 수 있는지 알려 줍니다.</p>
      <p>그림에서는 한 도시의 성인 ${S.n}명씩을 무작위로 뽑은 표본 ${S.reps}개를 다룹니다. 이 도시에서는 비율 <i>p</i> = ${f2(S.p)}가 새 자전거 도로에 찬성합니다. 그림은 <i>p</i>를 알고 있지만, 실제 조사에서는 결코 알 수 없습니다.</p>
      <p>각 표본은 자신의 ${ph}(점)과 그 주위의 95% <b>신뢰구간</b>(막대)을 줍니다. 세로선은 <i>p</i>입니다. 구간 ${S.reps}개 중 ${S.reps - M.MISSES}개가 이 선을 포함하고, 빨간색의 ${M.MISSES}은 빗나갑니다.</p>
      <p>이 단원에서는 이런 구간을 만들고, “95% 신뢰”가 무엇을 뜻하고 무엇을 뜻하지 않는지 살핍니다. 그다음 질문을 뒤집어, <b>유의성 검정</b>으로 주장된 <i>p</i> 값이 참일 때 표본이 놀라운 결과인지, 그리고 그 결정에서 어떤 오류가 생길 수 있는지 알아봅니다. 마지막으로 두 비율의 차에 같은 두 도구를 적용합니다.</p>
    `,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "표본 쉰 개, 구간 쉰 개",
  },
  {
    kicker: '6.1', title: "왜 정규분포인가?", sub: "p̂의 표본분포",
    body: `
      <p class="lede">표본비율은 표본마다 달라집니다. 표본이 충분히 크면 그 분포는 근사적으로 정규분포를 따르므로, 정규 모형으로 어떤 결과가 드문지 말할 수 있습니다.</p>
      <p>그림에서는 <i>p</i> = ${W.p}인 모집단에서 표본을 무작위로 뽑고, 각 표본의 ${ph}을 히스토그램에 쌓습니다. 왼쪽은 크기 ${W.ns[0]}인 표본, 오른쪽은 크기 ${W.ns[1]}인 표본입니다. 빨간 곡선은 정규 모형입니다.</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph}은 <i>p</i>를 중심으로 합니다. 즉 <b>불편</b>추정량입니다. 퍼짐은 <i>n</i>이 커질수록 줄어듭니다. σ는 <i>n</i> = ${W.ns[0]}일 때 ${f3(M.whySd[0])}, <i>n</i> = ${W.ns[1]}일 때 ${f3(M.whySd[1])}입니다. 표본이 ${W.ns[1] / W.ns[0]}배가 되면 퍼짐은 √${W.ns[1] / W.ns[0]}배 작아집니다.</p>
      <p><b>큰 수 조건.</b> <i>np</i> ≥ 10이고 <i>n</i>(1 − <i>p</i>) ≥ 10이면 모양이 근사적으로 정규분포입니다. <i>n</i> = ${W.ns[0]}일 때 <i>np</i> = ${M.whyCounts[0][0].toFixed(0)}이므로 히스토그램은 오른쪽으로 치우쳐 0 쪽에 몰리고, 정규 곡선은 넓이의 ${pc(M.whyBelow0[0])}을 0 아래에 둡니다. 그곳에는 ${ph}이 갈 수 없습니다. <i>n</i> = ${W.ns[1]}일 때 <i>np</i> = ${M.whyCounts[1][0].toFixed(0)}, <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}이므로 곡선이 잘 맞습니다.</p>
      <p><b>10% 조건.</b> σ 공식은 관측이 독립이라고 가정합니다. 비복원추출에서는 표본이 모집단의 10% 이하이면 이 가정이 충분히 성립합니다.</p>
      <p><b>예.</b> <i>n</i> = ${W.ns[1]}일 때 ${ph} ≥ ${M.FAR.at}일 가능성은 얼마일까요? <i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)}이고, P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}입니다. ${W.p}보다 그 정도 높은 표본은 우연만으로는 매우 드뭅니다.</p>
    `,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "크기 20인 표본, 크기 200인 표본",
  },
  {
    kicker: '6.2', title: "신뢰구간 만들기", sub: "통계량 ± (임계값)(표준오차)",
    body: `
      <p class="lede"><b>신뢰구간</b>은 <i>p</i>의 그럴듯한 값의 범위를 줍니다. 표본의 ${ph}에 <b>오차한계</b>를 더하고 뺀 것입니다.</p>
      <p>한 도시의 성인 ${Bk.n}명을 무작위로 뽑았더니 ${Bk.x}명이 새 자전거 도로에 찬성하므로, ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}입니다. <i>p</i>에 대한 일표본 <i>z</i> 구간은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p>95%에서 <i>z</i>* = ${zs}입니다. 표준정규분포의 가운데 95%는 −${zs}과 ${zs} 사이에 있습니다. <b>표준오차</b>는 알 수 없는 <i>p</i> 대신 ${ph}을 씁니다. 오차한계는 <i>z</i>* × SE = ${f3(M.bikeME)}입니다.</p>
      <table class="data">
        <tr><th>조건</th><th>확인</th></tr>
        <tr><td>무작위</td><td>성인을 무작위로 추출한 표본</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 도시 성인 ${big(Bk.N)}명의 10%</td></tr>
        <tr><td>큰 수</td><td><i>n</i>${ph} = ${Bk.x}, <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x}, 둘 다 ≥ 10</td></tr>
      </table>
      <p><b>왜 성립할까?</b> 표본의 95%에서 ${ph}은 <i>p</i>로부터 ${f2(M.ZS)}σ 이내에 놓입니다(파란 띠). 그럴 때마다 ${ph}의 양쪽으로 ${f2(M.ZS)} SE만큼 뻗은 구간은 <i>p</i>를 다시 덮습니다. 그림에서 표본 ${M.SAMPLES.findIndex(s => !s.hit) + 1}은 띠 밖에 놓이고, 그 구간은 빗나갑니다.</p>
      <p>시험에서는 절차의 이름을 쓰고, 조건을 확인하고, 계산한 뒤, 구간을 상황에 맞게 서술하세요.</p>
    `,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "표본 하나, 구간 하나",
  },
  {
    kicker: '6.2', title: "오차한계와 표본 크기", sub: "표본추출 전에 n 정하기",
    body: `
      <p class="lede">오차한계는 <i>n</i>이 커질수록 줄어들지만 느리게, 1/√<i>n</i>에 비례해 줄어듭니다. 조사를 계획할 때는 오차한계를 먼저 정하고 <i>n</i>을 구합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>*는 <i>p</i>의 추측값입니다. 추측값이 없으면 <i>p</i>* = 0.5를 씁니다. 그러면 <i>p</i>*(1 − <i>p</i>*) = 0.25로 최댓값이 되므로, <i>p</i>가 어떤 값이든 구한 <i>n</i>이면 충분합니다.</p>
      <p><b>예.</b> 95% 신뢰도에서 오차한계를 최대 ${Z.ME}로 하려면:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>따라서 <i>n</i> = ${M.N_NEED}입니다. 항상 <b>올림</b>하세요. ${M.N_NEED - 1}이면 오차한계가 ${Z.ME}보다 조금 큽니다. 예비 조사의 추정값 <i>p</i>* = ${Z.pilot}을 쓰면 ${M.N_PILOT}명이면 충분합니다(파란 곡선).</p>
      <p>오차한계를 절반으로 줄이려면 표본이 네 배 필요합니다. <i>n</i>이 제곱근 안에 있기 때문입니다.</p>
      <p>오차한계는 무작위 추출의 우연한 변동만 반영합니다. 포함 오류, 무응답, 유도 질문에서 오는 편향은 알려 주지 않습니다.</p>
    `,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "표본을 몇 개 뽑을까",
  },
  {
    kicker: '6.3', title: "신뢰구간 해석하기", sub: "95% 신뢰가 뜻하는 것과 뜻하지 않는 것",
    body: `
      <p class="lede">구간은 <i>p</i>에 대한 주장입니다. 신뢰수준은 그 구간을 만든 방법에 대한 주장입니다.</p>
      <p><b>구간.</b> “${f3(M.BIKE_CI[0])}에서 ${f3(M.BIKE_CI[1])}까지의 구간이 자전거 도로에 찬성하는 이 도시 전체 성인의 참 비율을 포함한다고 95% 신뢰한다.” 모수를 상황에 맞게 밝히세요.</p>
      <p><b>신뢰수준.</b> “크기 ${Bk.n}인 무작위 표본을 많이 뽑아 각각 95% 구간을 만들면, 그 구간들의 약 95%가 참 비율을 포함한다.” 그림에서는 ${S.reps}개 중 ${S.reps - M.MISSES}개가 그렇고, 빨간색 ${M.MISSES}개는 빗나가며, 그 구간들에는 빗나간다는 어떤 경고도 없었습니다.</p>
      <p><b>틀린 표현:</b> “<i>p</i>가 ${f3(M.BIKE_CI[0])}과 ${f3(M.BIKE_CI[1])} 사이에 있을 확률이 95%이다.” <i>p</i>는 고정된 값이며, 이 구간은 그것을 포함하거나 포함하지 않거나 둘 중 하나입니다. 또한 성인의 95%나 표본비율의 95%에 관한 말도 아닙니다.</p>
      <p><b>주장 뒷받침하기.</b> 구간 안의 모든 값은 <i>p</i>의 <b>그럴듯한</b> 값입니다.</p>
      <table class="data">
        <tr><th>주장</th><th>${ci(...M.BIKE_CI)}에서 얻는 결론</th></tr>
        <tr><td>과반이 찬성한다, <i>p</i> &gt; ${Bk.claim}</td><td>설득력 있음: 그럴듯한 모든 값이 ${Bk.claim}보다 큼</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>그럴듯함: 구간 안에 있음</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>그럴듯하지 않음: 구간이 그 값보다 아래임</td></tr>
      </table>
      <p>그럴듯하다고 해서 증명된 것은 아닙니다. 구간은 <i>p</i> = ${f2(Bk.guess)}임을 보이지 않고, ${f2(Bk.guess)}을 배제할 수 없다는 것만 보입니다.</p>
    `,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "대부분의 구간이 p를 포함한다",
  },
  {
    kicker: '6.3', title: "신뢰수준과 폭", sub: "신뢰도를 높이면 구간이 넓어지고, 자료가 늘면 다시 좁아진다",
    body: `
      <p class="lede">신뢰수준이 높을수록 더 큰 <i>z</i>*가 필요하고, 그래서 구간이 넓어집니다. 표본이 클수록 표준오차가 줄어, 구간도 좁아집니다.</p>
      <table class="data">
        <tr><th>수준</th><th><i>z</i>*</th><th>오차한계</th><th>구간</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%, <i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>모두 같은 ${ph} = ${f2(M.bikeP)}에서 나온 값입니다. 그림에서 빨간 구간은 ${pc(M.WIDTH.lo)}에서 ${pc(M.WIDTH.hi)}까지의 수준을 훑고, 파란 구간은 표본이 네 배이며 오차한계는 절반입니다.</p>
      <p>99% 구간은 <i>p</i>를 더 자주 포함하지만 말해 주는 것은 더 적습니다. 높은 신뢰도와 좁은 구간을 둘 다 원하면 더 큰 표본이 필요합니다.</p>
      <p>신뢰수준은 자료를 얻기 전에 정하며, 특정한 한 구간이 맞을 확률이 아닙니다. 수준도 <i>n</i>도 구간의 중심은 바꾸지 않습니다: ${ph}.</p>
    `,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "신뢰도가 높을수록 넓어진다",
  },
  {
    kicker: '6.4', title: "검정 설정하기", sub: "가설과 조건, <i>p</i><sub>0</sub>와 함께",
    body: `
      <p class="lede"><b>유의성 검정</b>은 표본이 <i>p</i>에 대한 주장에 반하는 설득력 있는 증거를 주는지 묻는다.</p>
      <p>한 휴대폰 제조사는 자사 휴대폰의 ${pc(T.p0, 0)}가 2년 안에 수리가 필요하다고 말한다. 소비자 단체는 그보다 더 많을 것이라고 의심한다. 제조사 휴대폰 중 무작위로 뽑은 ${T.n}대 가운데 ${T.x}대가 수리를 받았다: ${ph} = ${f3(M.testP)}.</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>여기서 <i>p</i>는 2년 안에 수리가 필요한 제조사 휴대폰 <b>전체</b>의 비율이다. <b>귀무가설</b> ${H0}는 “${T.p0}와 차이가 없다”는 주장이고, <b>대립가설</b> ${Ha}는 단체가 증거를 찾고 싶어 하는 주장이다. 가설은 모수 <i>p</i>에 관한 것이며 ${ph}에 관한 것이 아니고, 데이터를 보기 전에 정한다.</p>
      <p>${Ha}는 문제에 방향이 있으면 <b>단측</b>(&gt; 또는 &lt;)이고, 어떤 차이든 중요하면 <b>양측</b>(≠)이다.</p>
      <table class="data">
        <tr><th>조건</th><th>확인</th></tr>
        <tr><td>무작위</td><td>제조사 휴대폰에서 뽑은 무작위 표본</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 전체 휴대폰의 10%</td></tr>
        <tr><td>충분한 크기</td><td><i>n</i>${p0} = ${M.testCounts[0]}, <i>n</i>(1 − ${p0}) = ${M.testCounts[1]}, 둘 다 ≥ 10</td></tr>
      </table>
      <p>충분한 크기 조건에는 ${p0}를 쓰고 ${ph}는 쓰지 않는다. 검정은 ${H0}가 참일 때 어떤 일이 일어날지를 따지기 때문이다. 그림은 <i>p</i> = ${T.p0}에서 크기 ${T.n}인 표본 ${T.sims}개를 뽑아 그린 것이다. 표본비율은 중심이 ${T.p0}이고 표준편차가 ${f4(M.sd0)}인 정규분포 곡선 둘레에 쌓인다.</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "우연만으로 나오는 결과",
  },
  {
    kicker: '6.5', title: "p-값 해석하기", sub: "H<sub>0</sub>이 참이라면 얼마나 놀라운 결과인가",
    body: `
      <p class="lede"><b>p값</b>은 ${H0}가 참이라고 가정할 때, 관찰된 통계량만큼 또는 그보다 ${Ha} 방향으로 극단적인 통계량이 나올 확률이다.</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>그림에서 <i>p</i> = ${T.p0}로 뽑은 표본 ${T.sims}개 중 ${M.NULL_BEYOND}개가 ${f3(M.testP)} 이상이었다. 비율은 ${f3(M.NULL_BEYOND / T.sims)}로, 정규 모형의 ${f3(M.testPV)}에 가깝다.</p>
      <p><b>상황에 맞게:</b> “전체 제조사 휴대폰의 ${pc(T.p0, 0)}가 수리가 필요하다고 가정하면, 무작위로 뽑은 휴대폰 ${T.n}대에서 우연만으로 표본비율이 ${f3(M.testP)} 이상 나올 확률은 ${f3(M.testPV)}이다.”</p>
      <p>p값이 작으면 ${H0}이 참일 때 이런 데이터는 드물다는 뜻이므로 ${H0}에 반하는 증거가 된다. p값이 크면 ${H0}에서 흔히 나오는 데이터라는 뜻이므로 반하는 증거가 없다.</p>
      <p><b>아닌 것:</b> ${H0}이 참일 확률도, 결과가 우연히 일어났을 확률도 아니다. p값은 ${H0}을 <i>가정하고</i> 계산한다.</p>
      <p>양측 ${Ha}에서는 양쪽 꼬리를 모두 센다. p값은 |<i>z</i>| 바깥 넓이의 두 배이다.</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "p-값은 꼬리 확률이다",
  },
  {
    kicker: '6.6', title: "검정 결론 내리기", sub: "p-값을 α와 비교하기",
    body: `
      <p class="lede">데이터를 보기 전에 <b>유의수준</b> α를 정한다. p값이 α보다 작으면 ${H0}를 기각하고, 아니면 ${H0}를 기각하지 않는다.</p>
      <p><b>α = ${T.alpha}일 때:</b> ${f3(M.testPV)} &lt; ${T.alpha}이므로 ${H0}를 기각한다. “p값 ${f3(M.testPV)}이 α = ${T.alpha}보다 작으므로 ${H0}를 기각한다. 2년 안에 수리가 필요한 제조사 휴대폰이 전체의 ${pc(T.p0, 0)}보다 많다는 설득력 있는 증거가 있다.”</p>
      <p><b>α = ${T.alphaLow}일 때:</b> ${f3(M.testPV)} &gt; ${T.alphaLow}이므로 ${H0}를 기각하지 않는다. “수리가 필요한 휴대폰이 ${pc(T.p0, 0)}보다 많다는 설득력 있는 증거는 없다.”</p>
      <p>“${H0}를 채택한다”고 쓰지 않는다. 주장에 반하는 증거를 찾지 못했다고 해서 그 주장이 참임이 입증되는 것은 아니다.</p>
      <p>검정통계량으로도 같은 결정을 내린다. <i>z</i>가 임계값을 넘어서면 기각한다. α = ${T.alpha} 단측이면 <i>z</i>* = ${f3(zA)}이고, ${T.alphaLow}이면 ${f3(zLow)}이다. 그림에서 α는 ${M.DECIDE.amin}에서 ${M.DECIDE.amax}까지 변하며, 파란 영역은 <i>z</i>* 바깥이다. 결정은 <i>z</i> = ${f2(M.testZ)}를 지날 때 바뀐다.</p>
      <p>p값이 α보다 작은 결과를 그 수준에서 <b>통계적으로 유의하다</b>고 한다. 유의하다는 것은 크다거나 중요하다는 것과 같은 말이 아니다.</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "기각 또는 기각하지 못함",
  },
  {
    kicker: '6.7', title: "오류와 검정력", sub: "제1종 오류, 제2종 오류, 그리고 검출력",
    body: `
      <p class="lede">검정은 두 가지 방식으로 틀릴 수 있다. <b>검출력</b>은 거짓인 ${H0}를 제대로 기각할 확률이다.</p>
      <table class="data">
        <tr><th></th><th>${H0} 참</th><th>${H0} 거짓</th></tr>
        <tr><td>${H0} 기각</td><td><b>제1종 오류</b>, 확률 α</td><td>옳은 결정: 검출력</td></tr>
        <tr><td>기각하지 않음</td><td>옳은 결정</td><td><b>제2종 오류</b>, 확률 β</td></tr>
      </table>
      <p>상황에 맞게: 제1종 오류는 실제로는 ${pc(T.p0, 0)}가 수리가 필요한데 ${pc(T.p0, 0)}보다 많다고 결론 내리는 것이다. 제조사가 잘못 비난받는다. 제2종 오류는 실제로 더 많은 수리 비율을 놓치는 것이다. 소유자들은 계속 수리비를 낸다.</p>
      <p>참값이 <i>p</i> = ${P.pa}라고 하자. α = ${T.alpha}에서 검정은 ${ph} &gt; ${f4(PWN.crit)}일 때 기각한다. <i>n</i> = ${P.n0}일 때:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>검출력</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>검출력은 커진다</b>: 표본이 클수록(그림처럼 곡선이 좁아진다), α가 클수록(α = ${P.alpha2}, <i>n</i> = ${P.n0}일 때 ${f3(PW10.power)}), 참인 <i>p</i>가 ${p0}에서 멀수록. α를 낮추면 제1종 오류는 줄지만 β는 커진다. <i>n</i>이 고정되어 있으면 둘은 맞바꿈 관계이다.</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α, β와 검정력",
  },
  {
    kicker: '6.8', title: "차이에 대한 신뢰구간", sub: "서로 독립인 두 표본에서의 p̂<sub>1</sub> − p̂<sub>2</sub>",
    body: `
      <p class="lede">두 비율을 비교하려면 차이를 추정한다: (${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE.</p>
      <p>청소년 ${D.n1}명과 성인 ${D.n2}명을 각각 독립적으로 무작위 추출했다. 청소년 ${D.x1}명과 성인 ${D.x2}명이 주로 소셜 미디어로 뉴스를 본다고 답했다. ${ph}<sub>1</sub> = ${f2(BI.p1)}, ${ph}<sub>2</sub> = ${f2(BI.p2)}이고 차이는 ${f2(BI.d)}이다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>더하는 것은 표준오차가 아니라 분산이다. 독립인 두 추정량의 차이는 각각보다 더 많이 변한다.</p>
      <table class="data">
        <tr><th>조건</th><th>확인</th></tr>
        <tr><td>무작위</td><td>독립인 두 무작위 표본(또는 무작위 배정 실험의 두 집단)</td></tr>
        <tr><td>10%</td><td>각 표본 ≤ 해당 모집단의 10%</td></tr>
        <tr><td>충분한 크기</td><td>${D.x1}, ${D.n1 - D.x1}, ${D.x2}, ${D.n2 - D.x2}: 네 값 모두 ≥ 10</td></tr>
      </table>
      <p>어느 쪽이 집단 1인지 밝혀야 한다. 순서에 따라 부호가 정해진다. 성인에서 청소년을 뺀 차이는 ${ci(-BI.hi, -BI.lo)}이 된다.</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "오차한계를 포함한 차이",
  },
  {
    kicker: '6.9', title: "차이에 대한 주장 정당화하기", sub: "0은 p<sub>1</sub> − p<sub>2</sub>의 그럴듯한 값인가?",
    body: `
      <p class="lede">0이 구간 밖에 있으면, 두 비율이 다르다는 설득력 있는 증거가 된다. 0이 구간 안에 있으면 그렇지 않다.</p>
      <p><b>상황에 맞게:</b> “${f3(BI.lo)}에서 ${f3(BI.hi)}까지의 구간이, 주로 소셜 미디어로 뉴스를 보는 비율의 실제 차이(청소년 − 성인)를 포함한다고 95% 확신한다.”</p>
      <p>모든 값이 0보다 크므로, 청소년이 성인보다 그 비율이 더 높다는 설득력 있는 증거가 있다. 차이는 ${(100 * BI.lo).toFixed(1)}에서 ${(100 * BI.hi).toFixed(1)} 퍼센트포인트 사이이다.</p>
      <p><b>더 작은 연구.</b> 청소년 ${M.SMALL.n1}명과 성인 ${M.SMALL.n2}명에서 같은 ${ph}를 구하면 ${ci(SM.lo, SM.hi)}이 나온다(파란색). 0이 구간 안에 있다. 차이가 0일 가능성도 있으므로 이 데이터는 차이가 있다는 설득력 있는 증거를 주지 못한다.</p>
      <p>그렇다고 차이가 <i>없다</i>는 증거는 아니다. 이 구간은 ${f2(SM.hi)}만큼 큰 차이도 허용한다. 표본이 커지면 구간이 좁아진다.</p>
      <p>구간이 전부 음수이면 <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub>라는 증거가 된다. 0을 포함하는 구간은, α = 1 − <i>C</i>인 양측 검정에서 귀무가설을 기각하지 못하는 것과 같은 결론이다.</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "0이 구간 안에 있는가?",
  },
  {
    kicker: '6.10', title: "두 표본 검정 설정하기", sub: "H<sub>0</sub>: 차이 없음, 그리고 합동 비율",
    body: `
      <p class="lede">두 표본 <i>z</i> 검정은 두 표본비율의 차이가 우연으로 생기는 차이보다 큰지 묻는다.</p>
      <p>한 실험에서 지원자 ${F.n1 + F.n2}명을 무작위로 배정했다. ${F.n1}명은 문자 알림을 받았고 ${F.n2}명은 받지 않았다. 알림을 받은 집단에서는 ${F.x1}명이 독감 예방접종을 받았고(${f2(M.fluP1)}), 나머지 집단에서는 ${F.x2}명이 받았다(${f2(M.fluP2)}).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>여기서 <i>p</i><sub>1</sub>과 <i>p</i><sub>2</sub>는 알림이 있을 때와 없을 때 독감 예방접종을 받을 실제 비율이다.</p>
      <p><b>합동.</b> ${H0}는 두 비율이 같다고 말하므로, 검정은 두 집단을 합쳐서 그 하나의 공통 값을 추정한다. 이것이 <b>합동</b>(결합) 비율이다. 그림에서는 두 집단이 합쳐지고 접종자가 그 전체에 고르게 퍼진다:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>조건</th><th>확인</th></tr>
        <tr><td>무작위</td><td>두 처리에 무작위 배정</td></tr>
        <tr><td>10%</td><td>필요 없음: 모집단에서 추출하지 않음</td></tr>
        <tr><td>충분한 크기</td><td>${ph}<sub>c</sub>로: ${M.fluCounts.map(v => v.toFixed(1)).join(', ')}, 모두 ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "귀무가설 아래에서는 하나로 합친다",
  },
  {
    kicker: '6.11', title: "두 표본 검정 수행하기", sub: "z, p값, 그리고 상황에 맞는 결론",
    body: `      <p class="lede">검정통계량은 관측된 차이가 표준오차의 몇 배인지를 나타내며, 표준오차는 ${ph}<sub>c</sub>로 계산합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>p-값 = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)}, 그림의 빨간 꼬리 부분입니다.</p>
      <p><b>결론.</b> “p-값 ${f4(M.fluPV)}이(가) α = ${F.alpha}보다 작으므로 ${H0}을(를) 기각한다. 문자 알림이 이 자원자들과 비슷한 사람들의 독감 예방접종 비율을 높인다는 설득력 있는 증거가 있다.”</p>
      <p>무작위 배정 덕분에 결론을 인과관계로 말할 수 있습니다. 자원자는 무작위 표본이 아니므로, 결론은 이들과 비슷한 사람들에게만 적용됩니다.</p>
      <p>검정에서는 ${H0}이(가) <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>라고 하므로 합동 비율을 사용합니다. 이런 가정이 없는 신뢰구간에서는 합동하지 않습니다.</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "0.14는 얼마나 멀리 있는가?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `회색 막대 하나는 표본 하나의 95% 신뢰구간 ${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>)이며, 점은 그 ${ph}입니다. 각 막대는 <i>p</i>의 선을 가로지릅니다.`,
    facts: s => { const m = shownRods(s); return [["지금까지의 표본", `${m}`], ["p를 포함함", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `<i>p</i>를 놓친 구간: 그 ${ph}이(가) <i>p</i>에서 표준오차 ${f2(M.ZS)}배보다 멀리 떨어졌습니다. 95% 신뢰구간의 약 5%가 그렇고, 표본 하나만으로는 내 구간이 거기에 속하는지 알 수 없습니다.`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "모집단 비율은 고정된 수입니다. 구간은 표본마다 달라지지만 p는 달라지지 않습니다.", facts: () => [['p', f2(S.p)], ["표본당 n", `${S.n}`]] },
  small: { text: `크기 ${W.ns[0]}인 표본에서 얻은 ${ph}을(를) 들어오는 대로 나타냅니다. 가능한 값은 0, 0.05, 0.10, …이고, <i>np</i> = ${M.whyCounts[0][0]}이므로 히스토그램은 오른쪽으로 치우칩니다.`,
    facts: s => [["지금까지의 표본", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `크기 ${W.ns[1]}인 표본에서 얻은 ${ph}입니다. <i>np</i> = ${M.whyCounts[1][0]}, <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]}으로 둘 다 10 이상이므로 히스토그램은 정규분포 모양이 됩니다.`,
    facts: s => [["지금까지의 표본", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `평균 ${W.p}, σ = ${f3(M.whySd[0])}인 정규곡선입니다. 맞지 않습니다. 0 아래에도 넓이가 있고 치우침을 반영하지 못합니다.`, facts: () => [["0 아래의 넓이", pc(M.whyBelow0[0])]] },
  fit200: { text: `평균 ${W.p}, σ = ${f3(M.whySd[1])}인 정규곡선으로, 여기서 ${ph}의 좋은 모형입니다.`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `크기 ${S.n}인 모든 표본에서 ${ph}이(가) 놓이는 위치입니다. 중심은 <i>p</i>, 표준편차는 √(<i>p</i>(1 − <i>p</i>)/<i>n</i>)입니다.`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `표본분포의 가운데 95%로, <i>p</i>에서 ${f2(M.ZS)}σ 이내입니다. 여기에 놓이는 ${ph}의 구간은 <i>p</i>를 포함합니다.`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "무작위 표본 하나의 비율이 표본분포 어딘가에 놓입니다.", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `현재 표본의 ${ph} ± <i>z</i>*·SE입니다. <i>p</i>를 놓치면 빨간색입니다.`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["p 포함", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "p* = ${Z.pstar}일 때 각 n에 대한 95% 오차한계로, 가능한 가장 큰 값입니다. 1/√n처럼 줄어듭니다.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `추측값 p* = ${Z.pilot}을(를) 쓰면 p*(1 − p*)가 더 작아져, 같은 오차한계에 필요한 표본이 더 적습니다.`, facts: () => [["목표 ME를 위한 n " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `목표 오차한계와 이를 만족하는 표본 크기: (z*/ME)² × p*(1 − p*)를 올림한 값입니다.`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "곡선을 따라 움직이는 표본 크기와 그에 따른 오차한계입니다.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `같은 표본을 세 가지 신뢰수준으로 본 것입니다. 수준이 높을수록 구간이 넓어집니다.`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `다시 95%이고 성인 ${Bk.n}명 대신 ${big(NBIG)}명입니다. 표준오차가 절반이 되고 오차한계도 절반이 됩니다.`, facts: () => [["오차한계", f3(ME4)]] },
  live: { text: "${pc(M.WIDTH.lo)}에서 ${pc(M.WIDTH.hi)}까지 움직이는 신뢰수준과 그에 따른 구간입니다.", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `${H0}이(가) 참일 때 ${ph}의 표본분포입니다. 중심 ${T.p0}, 표준편차 √(${T.p0} × ${1 - T.p0}/${T.n}).`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `<i>p</i> = ${T.p0}에서 뽑은 크기 ${T.n}의 표본들로, 우연만으로 생기는 결과입니다. 빨간 점은 ${f3(M.testP)} 이상에 도달합니다.`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["0.295 이상", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `p-값: ${H0}을(를) 가정한 분포에서 관측된 ${f3(M.testP)} 이상(또는 그 너머)의 넓이입니다.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "표준정규분포: H₀가 참일 때 검정통계량 z의 분포입니다.", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "기각역: z*보다 바깥쪽 z, 넓이 α. 여기에 놓인 z는 H₀를 기각한다는 뜻입니다. α는 자료를 보기 전에 정합니다.", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "H₀ 기각" : "H₀ 기각 실패"]]; } },
  zstat: { text: `관측된 z와 그 p-값, 즉 그 바깥쪽의 넓이입니다.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `${H0}이(가) 참일 때 ${ph}의 분포입니다. n이 커지면 좁아집니다.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `참값이 p = ${P.pa}일 때 ${ph}의 분포입니다.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "H₀ 아래에서 기준값 바깥쪽: 참인 H₀를 잘못 기각하게 되는 표본들입니다. 넓이는 α입니다.", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `p = ${P.pa} 아래에서 기준값 안쪽: H₀를 잘못 유지하게 되는 표본들입니다. 넓이는 β입니다.`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `p = ${P.pa} 아래에서 기준값 바깥쪽: H₀를 올바르게 기각하는 표본들입니다. 넓이는 검정력 1 − β입니다.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "두 표본비율과 그 차이(빨간색)입니다.", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE이며, 두 표본의 표준오차를 합친 것입니다. 0은 구간 밖에 있습니다.`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "같은 비율을 크기 100의 표본에서 얻으면 표준오차가 더 크고 구간이 더 넓으며 0이 구간 안에 들어갑니다.", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "차이 0은 두 모비율이 같다는 뜻입니다. 구간 안에 있으면 그럴 수 있고, 밖에 있으면 그렇지 않습니다.", facts: () => [["빨간색 구간", BI.lo > 0 ? "0이 구간 밖" : "0이 구간 안"], ["파란색 구간", SM.lo > 0 ? "0이 구간 밖" : "0이 구간 안"]] },
  groups: { text: `공 하나가 자원자 한 명이고, 어두운 공은 독감 예방접종을 받은 사람입니다. ${H0} 아래에서는 두 집단의 비율이 같으므로 합동합니다: ${F.n1 + F.n2} 중 ${F.x1 + F.x2}.`, facts: () => [['reminder', f3(M.fluP1)], ["알림 없음", f3(M.fluP2)], ["합동 p̂c", f3(M.fluPc)]] },
  nul2: { text: `${H0}이(가) 참일 때 ${ph}₁ − ${ph}₂의 분포입니다. 중심 0, 표준오차는 ${ph}c로 계산합니다.`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `p-값: 관측된 차이 ${f2(M.fluD)} 바깥쪽의 넓이입니다.`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};
