// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "7장", title: "집단유전학과 양적유전학", sub: "집단 속의 유전자와 정도로 달라지는 형질",
    body: `
      <p class="lede">멘델은 한 번에 교배 하나를 따라갔습니다. 집단유전학은 집단 속 한 유전자의 모든 사본을 따라가며, 무엇이 그 빈도를 한 세대에서 다음 세대로 바꾸는지 묻습니다.</p>
      <p>빈도를 바꾸는 힘은 네 가지입니다. 돌연변이, 이주, 자연선택, 유전적 부동입니다. 이들이 없으면 하디와 바인베르크가 보인 대로 빈도는 그대로 유지됩니다. 이 장은 대립유전자를 세고, 그 평형을 검정한 다음, 근친 교배, 선택, 부동을 하나씩 더하며, 키처럼 여러 유전자와 환경이 함께 정하는 형질로 끝납니다.</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "유전자형에서 대립유전자로",
  },
  {
    kicker: '7.1', title: "대립유전자 빈도", sub: "사본 세기",
    body: `
      <p class="lede">유전학에서 <b>집단</b>은 서로 교배하는 개체들의 무리입니다. 집단의 <b>유전자풀</b>은 이들이 가진 모든 대립유전자입니다. MN 혈액형은 세기에 알맞습니다. <i>M</i>과 <i>N</i> 대립유전자는 공동 우성이므로 모든 유전자형을 겉모습에서 바로 읽을 수 있습니다.</p>
      <table class="data">
        <tr><th>유전자형</th><th>사람 수</th><th>유전자형 빈도</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>이 가상의 표본에서는 ${M.N_PEOPLE.toLocaleString('en-US')}명에게 대립유전자가 ${(2 * M.N_PEOPLE).toLocaleString('en-US')}개 있습니다. <i>MM</i>인 사람은 각각 <i>M</i>을 두 개, <i>MN</i>인 사람은 하나 가집니다.</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>같은 말로, p는 <i>MM</i>의 빈도에 <i>MN</i> 빈도의 절반을 더한 값입니다. 그림에서는 사람마다 대립유전자 하나씩을 나타내는 두 반쪽으로 된 막대이고, 그 반쪽들을 대립유전자별로 분류합니다. 생식세포는 대립유전자를 하나씩 가지므로, 다음 세대로 전해지는 것은 대립유전자 빈도입니다.</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "대립유전자 세기",
  },
  {
    kicker: '7.2', title: "하디-바인베르크 법칙", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">1908년 G. H. 하디와 빌헬름 바인베르크는 각각 무작위 교배에서는 대립유전자 빈도가 저절로 변하지 않고, 유전자형 빈도는 한 세대 뒤에 일정한 비율로 안정됨을 보였습니다.</p>
      <p>생식세포가 무작위로 만나면 <i>A</i> 난자가 <i>A</i> 정자를 만날 확률은 p × p입니다. 그러므로 유전자형은 <b>p²</b> <i>AA</i>, <b>2pq</b> <i>Aa</i>, <b>q²</b> <i>aa</i>이고, 이들이 만드는 <i>A</i> 생식세포의 빈도는 p² + pq = p로 다시 같아집니다. 이는 집단이 크고, 교배가 무작위이며, 돌연변이, 이주, 선택이 없을 때 성립합니다. 깨진 가정은 하나하나가 빈도를 바꾸는 힘이며, 그래서 이 법칙이 기준선이 됩니다.</p>
      <p>그림은 세 비율을 p에 대해 그립니다. 이형접합자는 p = ½일 때 가장 흔합니다. 대립유전자가 드물면 그 사본은 거의 모두 이형접합자에 있습니다. 낭포성 섬유증은 북유럽계 사람에서 출생 약 ${M.CF.births.toLocaleString('en-US')}명 중 1명에게 나타나므로 q² = 1/${M.CF.births.toLocaleString('en-US')}, q = ${M.CF_Q}이고, 보인자는 2pq = ${pct(M.CF_CARRIER)}, 약 ${Math.round(1 / M.CF_CARRIER)}명 중 1명입니다. 보인자가 발현한 사람의 약 ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)}배입니다.</p>
      <p><b>X 연관 유전자.</b> 남성은 X가 하나이므로 발현한 남성의 비율은 q 자체입니다. 적록 색맹은 유럽계 남성의 약 ${pct(M.XL.q, 0)}에게 나타납니다. 여성은 사본이 두 개 필요하므로 약 q² = ${pct(M.XL.q ** 2, 2)}만 발현합니다.</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "p에 대한 유전자형 빈도",
  },
  {
    kicker: '7.3', title: "하디-바인베르크 검정하기", sub: "χ² 검정, 자유도 1",
    body: `
      <p class="lede">표본이 하디-바인베르크 비율에 맞을까요? 표본에서 p를 추정하고, 기대 개수를 계산해 χ²로 비교합니다.</p>
      <table class="data">
        <tr><th>유전자형</th><th>관찰</th><th>기대</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}. 부류는 세 개이지만 자유도는 3 − 1 − 1 = ${M.DF}입니다. 개수의 합이 N이어야 해서 하나가 줄고, p를 같은 자료에서 추정했기 때문에 하나가 더 줄기 때문입니다. 자유도 1에서 5% 임계값은 ${M.CRIT}이므로 표본은 적합합니다.</p>
      <p>적합도가 낮으면 가정 하나가 깨졌다는 뜻입니다. 이형접합자가 너무 적으면 근친 교배이거나, 빈도가 다른 집단이 섞인 표본(<b>발룬드 효과</b>)일 수 있습니다. 한쪽 동형접합자가 너무 적으면 표본을 얻기 전에 그것에 불리한 선택이 있었음을 뜻할 수 있습니다.</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "관찰값과 기댓값",
  },
  {
    kicker: '7.4', title: "근친 교배", sub: "친척끼리의 교배",
    body: `
      <p class="lede">친척은 공통 조상에게서 물려받은 대립유전자를 공유하므로 자녀가 동형접합자일 때가 더 많습니다. <b>근교계수</b> F는 한 자리에서 개체의 두 대립유전자가 동일 계통(한 조상 대립유전자의 사본)일 확률입니다.</p>
      <p>F를 구하려면 한쪽 부모에서 공통 조상까지 올라갔다가 다른 쪽 부모로 내려오는 고리를 하나씩 따라갑니다. 고리 위에 n명이 있으면(자녀는 세지 않음), 대립유전자 하나가 고리를 끝까지 돌아 전달될 확률은 (½)<sup>n</sup>입니다. 사촌 사이에서는 고리마다 ${M.LOOP}명이 있고 조부모는 두 명입니다.</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(공통 조상 자신이 근친이면 각 항에 1 + F<sub>A</sub>를 곱합니다.) 근친 교배는 대립유전자 빈도를 바꾸지 않고 유전자형을 이형접합자에서 동형접합자로 옮깁니다.</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>q = ${M.INB.q}인 열성 대립유전자에서 무작위 부부의 자녀가 <i>aa</i>일 확률은 ${M.pAA(M.INB.q, 0).toFixed(4)}이고, 사촌 부부의 자녀는 ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}로 약 ${M.INB_RATIO.toFixed(1)}배 더 자주 나타납니다. 대립유전자가 드물수록 이 비는 커지며, 그래서 드문 열성 질환은 친척 사이의 자녀에게서 유독 많이 나타납니다. 그에 따른 적응도 저하가 <b>근친 약세</b>입니다. 자가 수정은 세대마다 이형접합자를 절반으로 줄입니다.</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "두 고리, F = 1/16",
  },
  {
    kicker: '7.5', title: "자연선택", sub: "적응도와 q의 변화",
    body: `
      <p class="lede">유전자형의 <b>적응도</b> w는 다음 세대에 대한 그 유전자형의 상대적 기여도입니다. <i>AA</i>, <i>Aa</i>, <i>aa</i>의 적응도가 w<sub>AA</sub>, w<sub>Aa</sub>, w<sub>aa</sub>이면, 한 세대의 선택 뒤에는 다음과 같습니다.</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>열성 치사</b>(w<sub>aa</sub> = 0)는 q<sub>t</sub> = q₀/(1 + tq₀)로 줄어듭니다. ${M.LETHAL.q0}에서 시작하면 10세대 뒤에 ${M.qLethal(10).toFixed(3)}이지만, q에서 절반이 되려면 1/q세대가 걸리므로 드문 대립유전자는 이형접합자 속에 숨어 아주 느리게 줄어듭니다. 반면 우성 치사는 한 세대 만에 사라집니다. 드문 해로운 대립유전자는 새 돌연변이와 선택 사이의 균형에서 유지되며, 열성에서는 대략 q̂ = √(μ/s)입니다. μ = 10<sup>−6</sup>이고 치사이면 ${M.Q_MUTSEL}입니다.</p>
      <p><b>이형접합자 우위</b>(초우성)는 두 대립유전자를 모두 유지합니다. 적응도가 1 − s, 1, 1 − t이면 q는 q̂ = s/(s + t)에서 안정되며, 그림에서는 s = ${M.HETADV.s}, t = ${M.HETADV.t}, q̂ = ${M.Q_HAT}입니다. 교과서의 예는 낫 모양 적혈구입니다. 말라리아가 있는 지역에서 <i>Hb<sup>A</sup>Hb<sup>S</sup></i> 보인자는 중증 말라리아로부터 보호되고 <i>Hb<sup>S</sup>Hb<sup>S</sup></i>인 사람은 낫 모양 적혈구 질환을 앓으므로, <i>Hb<sup>S</sup></i> 대립유전자는 흔하게 유지됩니다.</p>
      <p><b>이주</b>(유전자 흐름)는 집단을 섞습니다. 매 세대 비율 m이 빈도 Q인 집단에서 들어오면 q′ = (1 − m)q + mQ이고, 그 차이는 세대마다 1 − m배로 줄어듭니다.</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "두 종류의 선택",
  },
  {
    kicker: '7.6', title: "유전적 부동", sub: "작은 집단에서의 우연",
    body: `
      <p class="lede">각 세대의 대립유전자는 앞 세대에서 뽑은 표본입니다. 작은 집단에서는 표본이 크게 벗어날 수 있어 빈도가 무작위로 떠돌아다니는데, 이것이 <b>유전적 부동</b>입니다.</p>
      <p>그림은 개체 ${M.DRIFT.N}마리(대립유전자 각 ${2 * M.DRIFT.N}개)의 집단 ${M.DRIFT.pops}개를 모두 p = ${M.DRIFT.p0}에서 시작해 ${M.DRIFT.gens}세대 동안 돌립니다. 각 집단은 대립유전자가 <b>고정</b>(p = 1)되거나 <b>소실</b>(p = 0)될 때까지 표류하며, 그 뒤에는 아무것도 변하지 않습니다. 끝에서는 ${M.FIXED}개가 고정, ${M.LOST}개가 소실, ${M.DRIFT.pops - M.FIXED - M.LOST}개가 아직 분리 중입니다. 집단들은 서로 갈라지고 각각 변이를 잃지만, 이들의 평균은 ${M.DRIFT.p0} 근처에 머뭅니다. 대립유전자가 결국 고정될 확률은 현재 빈도와 같기 때문입니다. 새로운 중립 돌연변이는 1/(2N)에서 시작하므로 거의 항상 소실되며, 드물게 고정되는 것은 약 4N세대가 걸립니다.</p>
      <p>중요한 것은 <b>유효 집단 크기</b> N<sub>e</sub>이며, 대개 실제 개체 수보다 작습니다. 번식하는 수컷과 암컷의 수가 다르면 N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>)입니다. 수컷 ${M.NE_EX.m}마리와 암컷 ${M.NE_EX.f}마리이면 N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}이며, ${M.NE_EX.m + M.NE_EX.f}이 아닙니다.</p>
      <p><b>창시자 효과</b>는 소수가 새 집단을 시작할 때 일어나는 부동입니다. 드문 열성 왜소증인 엘리스-판 크레벨트 증후군은 소수의 창시자에게서 내려온 랭커스터 카운티의 올드 오더 아미시에서 훨씬 흔합니다. <b>병목 현상</b>은 개체 수가 급감하는 것입니다. 북방코끼리바다표범은 1890년대에 사냥으로 약 20마리까지 줄었고, 오늘날의 큰 집단은 유전적 변이가 매우 적습니다.</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "표류하는 열 개의 집단",
  },
  {
    kicker: '7.7', title: "양적 형질", sub: "많은 유전자, 유전력, 선택에 대한 반응",
    body: `
      <p class="lede">키, 수확량, 혈압은 연속적으로 변합니다. 이들은 <b>양적</b>(다인자) 형질로, 효과가 작은 많은 유전자와 환경이 함께 작용합니다.</p>
      <p>1909년 헤르만 닐손에를레는 붉은 밀과 흰 밀을 교배했습니다. 낟알 색은 대립유전자가 가산적으로 작용하는 유전자 세 개를 따랐습니다. 이런 유전자 n개는 F₂에서 ${M.classes(3)} = 2n + 1개의 색 부류를 만들고, 양 끝은 각각 (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}입니다. 유전자가 더 많고 환경 잡음이 조금 있으면 부류는 흐려져 종 모양 곡선이 됩니다.</p>
      <p>형질의 분산은 V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>로 나뉘고, V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub>(가산, 우성, 상호작용)입니다. <b>광의의 유전력</b>은 H² = V<sub>G</sub>/V<sub>P</sub>이고, <b>협의의 유전력</b> h² = V<sub>A</sub>/V<sub>P</sub>는 자손이 부모를 닮게 하는 부분입니다. 이는 쌍둥이 같은 친척의 유사성에서 추정하며, h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>)입니다. 유전력은 한 환경의 한 집단에 대한 값입니다. 두 집단이 왜 다른지는 알려 주지 않습니다.</p>
      <p>육종가는 <b>선택에 대한 반응</b>을 다음 식으로 예측합니다.</p>
      <p class="eq">R = h²S</p>
      <p>여기서 S인 선택 차는 선택된 부모의 평균이 집단 평균보다 얼마나 높은지입니다. 그림(가상)에서 집단의 평균은 ${M.QT.mean}이고, 상위 ${Math.round(M.SHARE * 100)}%를 교배시키며 그 평균이 ${M.QT.sel}이므로 S = ${M.S_DIFF}입니다. h² = ${M.QT.h2}이면 자손의 평균은 ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}입니다. 이런 형질의 바탕이 되는 유전자는 지도 작성으로 <b>QTL</b>(양적 형질 유전자좌)로 찾고, 사람에서는 전장 유전체 연관 분석(8.5)으로 찾습니다.</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "표본의 사람들을 수에 비례한 막대로 나타낸 것: MM, MN, NN. 각 막대의 두 반쪽이 두 대립유전자입니다.", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "같은 대립유전자를 분류한 것: M(빨강)과 N(파랑).", facts: () => [['M', `${2 * M.N_PEOPLE} 중 ${2 * M.MN.MM + M.MN.MN}, p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}, q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "하디-바인베르크 평형에서의 동형접합자: p²와 q².", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "이형접합자 2pq: p = ½일 때 가장 높은 ½.", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "표본의 유전자형 개수.", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "표본 자체의 p로 하디-바인베르크가 예측한 개수.", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)} (df ${M.DF})`]] },
  family: { text: "사촌 결혼: 사촌들의 부모는 오누이입니다.", facts: () => [["이들 자녀의 F", '1/16']] },
  loopA: { text: "사촌에서 사촌까지 할아버지를 거치는 경로 하나: 다섯 명이므로 (½)⁵.", facts: () => [["고리 위의 사람 수", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "할머니를 거치는 두 번째 경로: 또 하나의 (½)⁵.", facts: () => [["고리 위의 사람 수", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "열성 치사 대립유전자: aa는 번식하지 못하지만 보인자가 숨겨 줍니다.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "이형접합자 우위로 유지되는 대립유전자로, 드문 상태에서 평형점까지 늘어납니다.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "각 선은 한 집단의 대립유전자 빈도입니다. 고정으로 끝나면 빨강, 소실되면 파랑, 아직 분리 중이면 회색입니다.", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["아직 분리 중", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "열 집단의 평균으로, 부동은 평균적으로는 이를 움직이지 않습니다.", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "집단 속의 형질: 종 모양 곡선.", facts: () => [['mean', `${M.QT.mean}`], ["표준편차", `${M.QT.sd}`]] },
  selected: { text: "교배용으로 고른 부모: 기준선 위의 모든 개체.", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["그 평균", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "이들의 자손: 부모가 얻은 이점의 h²만큼만 이동합니다.", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};
