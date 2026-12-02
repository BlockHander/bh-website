// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "6단원", title: "세라믹, 고분자, 복합재료", sub: "금속 너머",
    body: `
      <p class="lede">낚싯대는 유리로 되어 있지만 부러지지 않고 반으로 휘어집니다. 비결은 복합재료입니다. 플라스틱 속에 유리 섬유(빨간색)가 들어 있습니다.</p>
      <p>금속은 재료의 주요 종류 중 하나일 뿐입니다. <b>세라믹</b>(산화물, 질화물, 탄화물, 유리)은 금속과 비금속의 화합물로, 이온 결합과 공유 결합으로 이루어져 단단하고, 뻣뻣하고, 열에 강하며, 잘 부서집니다. <b>고분자</b>(플라스틱과 고무)는 탄소 원자의 긴 사슬로, 가볍고 모양을 만들기 쉬우며 금속에 비해 무릅니다. <b>복합재료</b>는 두 재료를 결합해 어느 쪽도 혼자서는 갖지 못한 성질을 얻습니다.</p>
      <p>이 단원은 각각을 차례로 다룹니다. 세라믹 결정에서 이온이 어떻게 쌓이고 세라믹이 왜 그렇게 부서지는지, 고분자 사슬이란 무엇이며 그 구조가 녹는지 여부를 어떻게 정하고 하중을 받으면 어떻게 거동하는지, 그리고 섬유 복합재료의 강성이 구성 요소로부터 어떻게 나오는지입니다.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "유리 섬유 복합재료",
  },
  {
    kicker: '6.1', title: "세라믹 결정 구조", sub: "전하 균형과 반지름비",
    body: `
      <p class="lede">세라믹 결정은 이온으로 이루어집니다. 양전하를 띤 <b>양이온</b>(대개 금속이며 더 작음)과 음전하를 띤 <b>음이온</b>입니다. 두 가지가 이들이 어떻게 쌓일지 정합니다.</p>
      <p>첫째, 결정은 전기적으로 중성이어야 합니다. NaCl은 Cl<sup>−</sup> 하나당 Na<sup>+</sup> 하나, CaF<sub>2</sub>는 F<sup>−</sup> 둘당 Ca<sup>2+</sup> 하나입니다. 둘째는 크기입니다. 양이온은 주위의 모든 음이온에 닿아 있을 때 안정하므로, 몇 개의 음이온이 둘러쌀 수 있는지, 즉 <b>배위수</b>는 반지름의 비 <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>에 달려 있습니다.</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>배위수</th><th>기하 구조</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>염화나트륨의 경우 ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}이며, 각 Na<sup>+</sup>는 Cl<sup>−</sup> 여섯 개의 정팔면체 안에 놓이는데, 이것이 <b>암염</b> 구조입니다(그림의 왼쪽, MgO와 FeO도 같음). 세슘은 더 큽니다. ${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)}이므로 배위수는 8이고, CsCl은 Cl<sup>−</sup>의 단순 입방 배열에 Cs<sup>+</sup>가 가운데 놓입니다(오른쪽).</p>
      <p>밀도는 단위포에서 구합니다. 암염에서는 이온이 입방체의 모서리를 따라 맞닿으므로 <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm이고, 각 단위포에는 NaCl 단위가 네 개 들어 있습니다.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>측정값은 ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>입니다.</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "암염과 염화세슘",
  },
  {
    kicker: '6.2', title: "세라믹의 기계적 거동", sub: "강하고, 뻣뻣하고, 잘 부서짐",
    body: `
      <p class="lede">세라믹은 실온에서 거의 항상 소성 변형하기 전에 부러집니다. 이온 결정에서는 미끄러짐이 같은 전하의 이온들을 서로 가까이 밀어 넣게 되므로, 작동하는 슬립계가 거의 없습니다.</p>
      <p>세라믹은 인장 시험이 어렵기 때문에(그립에서 부러지고, 정렬이 조금만 어긋나도 휘어짐) 강도는 <b>굽힘</b>으로 측정합니다. 직사각형 단면의 막대를 두 받침 위에 놓고 가운데에 하중을 걸어 부러질 때까지 가합니다. 아랫면이 늘어나고(빨간색), 균열은 그곳의 결함에서 시작됩니다. <b>굽힘 강도</b>는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>예제.</b> 폭 <i>b</i> = ${Bd.b} mm, 두께 <i>d</i> = ${Bd.d} mm이고 받침 간격이 ${Bd.L} mm인 가상의 알루미나 막대가 ${Bd.F} N에서 부러집니다.</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>측정된 강도는 크게 흩어지는데, 각 시편이 자신의 가장 나쁜 결함에서 부러지기 때문입니다. 세라믹은 압축에서 인장보다 약 열 배 강합니다. 압축은 균열을 벌리지 않고 닫기 때문입니다.</p>
      <p>기공도 결함이며 강성을 낮춥니다. 알루미나(<i>E</i><sub>0</sub> = ${M.POR.E0} GPa)에 기공 비율 <i>P</i> = ${M.POR.P}이 있으면 <i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa입니다.</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "3점 굽힘 시험",
  },
  {
    kicker: '6.3', title: "고분자 분자", sub: "반복 단위와 분자량",
    body: `
      <p class="lede">고분자는 수천 개의 작고 똑같은 단위가 사슬로 이어진 분자입니다. 가장 흔한 플라스틱인 폴리에틸렌은 에틸렌 C<sub>2</sub>H<sub>4</sub>가 끝에서 끝으로 이어진 것입니다.</p>
      <p>각 탄소는 사슬의 탄소 둘, 수소 둘과 공유 결합합니다. 사슬의 가장 작은 반복 조각이 <b>반복 단위</b>(빨간색)이며, 폴리에틸렌에서는 —CH<sub>2</sub>—CH<sub>2</sub>—입니다. 수소 하나를 염소로 바꾸면 폴리염화비닐(PVC)이 되고, 넷 모두를 플루오린으로 바꾸면 테플론(PTFE)입니다.</p>
      <p>시료 속 사슬의 길이는 모두 같지 않으므로 분자량은 평균입니다. <b>수평균</b>은 각 크기 구간에 든 사슬의 수로 가중하고, <b>중량평균</b>은 그 구간의 질량으로 가중합니다.</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>한 시료의 분포를 일곱 구간으로 나누면 이 값들은 ${r0(M.MN)}과 ${r0(M.MWW)} g/mol이 됩니다. <b>중합도</b>는 사슬 하나에 든 반복 단위의 평균 개수입니다.</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>예제.</b> <i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol인 가상의 폴리에틸렌. 반복 단위는 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol이므로 <i>DP</i> = ${r0(M.PE_DP)}입니다. 사슬이 길수록 더 많이 엉켜 녹는점과 강도가 높아집니다.</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "폴리에틸렌 사슬",
  },
  {
    kicker: '6.4', title: "분자 구조", sub: "열가소성 수지와 열경화성 수지",
    body: `
      <p class="lede">사슬이 무엇과 연결되어 있는지는 무엇으로 이루어졌는지만큼 중요합니다.</p>
      <ul><li><b>선형</b> 사슬은 끝에서 끝으로만 이어집니다. 이웃은 약한 판데르발스 힘과 수소 결합으로 붙들려 있어 미끄러질 수 있습니다(그림에서 서로 부대끼며 움직임).</li>
        <li><b>가지형</b> 사슬은 곁가지가 있어 서로를 떨어뜨려 놓아 밀도가 낮아집니다. 저밀도 폴리에틸렌은 가지형이고, 고밀도 폴리에틸렌은 거의 선형입니다.</li>
        <li><b>가교형</b> 사슬은 이웃과 공유 결합(빨간색)으로 묶여 있습니다. 고무는 <b>가황</b>할 때 황으로 가교됩니다.</li>
        <li><b>망상</b> 고분자는 활성 결합이 셋 이상인 단위로 이루어져 하나의 3D 그물을 이룹니다. 에폭시와 페놀-포름알데히드가 그 예입니다.</li></ul>
      <p>이에 따라 고분자는 열에 대한 반응으로 나뉩니다. <b>열가소성 수지</b>(선형 또는 가지형)는 가열하면 무르고 식히면 굳으며, 이를 되풀이할 수 있어 성형하고 재활용할 수 있습니다. <b>열경화성 수지</b>(많이 가교되었거나 망상)는 경화되면 영구히 굳습니다. 가열해도 무르지 않고, 열이 너무 많으면 결합이 끊어져 탑니다. 열경화성 수지는 대체로 더 단단하고, 더 강하고, 온도에 더 안정적입니다.</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "선형, 가지형, 가교형, 망상",
  },
  {
    kicker: '6.5', title: "결정화도, 녹음, 유리 전이", sub: "T_g와 T_m",
    body: `
      <p class="lede">고분자 사슬은 나란히 늘어서 접히며 질서 있는 결정을 이룰 수 있지만, 길게 엉킨 사슬이 모든 곳에서 그렇게 하기는 어렵습니다. 대부분의 고분자는 <b>반결정질</b>입니다. 비정질 속에 결정 영역이 있습니다.</p>
      <p>작고 규칙적인 곁가지가 있는 선형 사슬이 가장 쉽게 결정화하고, 가지형, 가교형, 불규칙한 사슬은 가장 어렵습니다. 결정화도가 높을수록 밀도, 강성, 강도가 높아집니다.</p>
      <p>고분자를 가열하면서 <b>비부피</b>(그램당 부피)를 보세요. 결정은 <b>녹는 온도</b> <i>T<sub>m</sub></i>에서 값이 불연속적으로 뜁니다. 비정질 고분자는 그런 도약이 없고, <b>유리 전이 온도</b> <i>T<sub>g</sub></i>에서 딱딱한 유리에서 고무 같은 고체로 바뀌며 기울기가 변합니다. 반결정질 고분자(빨간색)는 둘 다 보입니다. (곡선은 가상의 것입니다.)</p>
      <table class="data"><tr><th>고분자</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>그래서 폴리에틸렌은 실온에서 유연하고(<i>T<sub>g</sub></i>보다 높음) 폴리스티렌은 유리 같고 잘 부서집니다(그보다 낮음). 뻣뻣한 사슬, 부피가 큰 곁가지, 극성 작용기는 두 온도를 모두 높입니다.</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "온도에 따른 비부피",
  },
  {
    kicker: '6.6', title: "고분자의 기계적 거동", sub: "취성, 소성, 탄성체",
    body: `
      <p class="lede">고분자도 금속처럼 시험하지만 곡선은 세 가지 모양이 있고, 모두 온도와 당기는 속도에 따라 크게 달라집니다.</p>
      <ul><li><b>취성</b> 고분자(파란색)는 세라믹처럼 거동합니다. 파괴될 때까지 거의 직선입니다.</li>
        <li><b>소성</b> 고분자(빨간색)는 항복한 뒤 목(neck)이 생깁니다. 금속에서는 목이 계속 가늘어지지만, 고분자에서는 목 안의 사슬이 나란히 정렬되어 강해지므로 목이 시편을 따라 퍼지고, 파괴되기 전에 응력이 다시 오릅니다.</li>
        <li><b>탄성체</b>(검은색)는 <i>T<sub>g</sub></i>보다 높은 온도에서 가볍게 가교된 사슬입니다. 당기면 사슬이 풀리고, 가교가 사슬을 다시 끌어당깁니다. 자기 길이의 몇 배로 늘어났다가 회복됩니다.</li></ul>
      <p>고분자의 탄성 계수는 약 7 MPa에서 4 GPa(금속은 48에서 410 GPa)까지, 인장 강도는 약 10에서 100 MPa까지입니다. 고분자를 데우거나 더 천천히 당기면 탄성 계수와 강도는 낮아지고 연성은 높아집니다. (세 곡선은 가상의 것입니다.)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "고분자 응력-변형률 곡선 세 종류",
  },
  {
    kicker: '6.7', title: "섬유 강화 복합재료", sub: "혼합 법칙",
    body: `
      <p class="lede"><b>복합재료</b>는 둘 이상의 재료를 합친 것으로, 연속된 <b>기지</b>와 그 안의 <b>분산상</b>으로 이루어집니다. 콘크리트는 시멘트 속의 자갈이고, 유리 섬유 강화 플라스틱은 고분자 속의 유리 섬유입니다.</p>
      <p>연속적으로 정렬된 섬유 방향으로 복합재료를 당기면 섬유와 기지가 함께 늘어납니다(<b>등변형률</b>). 각각 탄성 계수에 비례해 응력을 떠맡고, 복합재료의 탄성 계수는 부피로 가중한 평균, 즉 <b>혼합 법칙</b>입니다.</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>예제.</b> 폴리에스터(<i>E<sub>m</sub></i> = ${C.Em} GPa) 속에 ${C.Vf * 100} vol%의 유리 섬유(<i>E<sub>f</sub></i> = ${C.Ef} GPa)가 든 경우:</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>섬유는 기지의 ${f(M.LOAD_RATIO, 1)}배의 하중을 떠맡습니다. 섬유와 수직 방향으로 당기면 둘이 같은 응력을 받고(<b>등응력</b>) 탄성 계수는 훨씬 낮아집니다.</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>그래프의 두 선은 어느 하중 방향에서든 탄성 계수의 한계를 정합니다. 정렬된 섬유 복합재료는 한 방향으로는 매우 뻣뻣하고 다른 방향으로는 약하므로, 부품은 서로 다른 각도로 쌓은 층으로 만듭니다.</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "종방향과 횡방향 탄성 계수",
  },
  {
    kicker: '6.8', title: "섬유 길이와 기지", sub: "섬유가 충분히 길어야 하는 이유",
    body: `
      <p class="lede">하중은 기지를 거쳐 섬유 표면을 따르는 전단으로 섬유에 전달됩니다. 섬유의 양 끝 가까이에서는 전체 응력이 쌓일 만한 길이가 부족합니다.</p>
      <p>섬유는 <b>임계 길이</b>보다 길어야만 완전한 강도에 이릅니다.</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>*는 섬유의 강도, <i>d</i>는 지름, τ<sub><i>c</i></sub>는 섬유와 기지 사이 결합의 전단 강도(기지의 전단 강도가 더 낮으면 그 값)입니다. σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa, <i>d</i> = ${M.LC.d * 1000} µm인 가상의 유리 섬유가 τ<sub><i>c</i></sub> = ${M.LC.tau} MPa인 기지 속에 있다면,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p><i>l<sub>c</sub></i>보다 훨씬 긴 섬유(약 15배 넘게)는 <b>연속</b> 섬유로 보며 거의 자기 몫의 전체를 떠맡고, 훨씬 짧은 섬유는 거의 보강하지 못합니다. 복합재료 안에서 기지는 섬유를 서로 묶고, 균열을 일으킬 흠집으로부터 섬유 표면을 보호하며, 한 섬유의 균열이 다음 섬유로 번지는 것을 막기도 합니다.</p>
      <p>이 모든 종류 가운데 고르는 것은 절충입니다. 인성에는 금속, 경도와 내열성에는 세라믹, 가벼움과 성형 용이성에는 고분자, 그리고 둘 이상을 함께 얻으려면 복합재료를 씁니다.</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "기지가 하중을 섬유로 전달함",
  },
];

export const PLATES = {
  nacl: { text: "암염: 면심 입방 격자 위의 Cl⁻ 음이온(종이색)과 그 사이 팔면체 틈의 Na⁺.", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["세포당 NaCl", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "나트륨 이온: 각각 정팔면체의 꼭짓점에 있는 염화 이온 여섯 개와 맞닿습니다.", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "염화세슘: Cl⁻는 입방체의 꼭짓점에, Cs⁺는 그 중심에 있습니다. BCC가 아닙니다. 두 자리에 서로 다른 이온이 있기 때문입니다.", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "세슘 이온: 염화 이온 여덟 개와 맞닿을 만큼 큽니다.", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "3점 굽힘으로 하중을 받는 직사각형 세라믹 막대.", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "막대 아래의 롤러 두 개, 간격은 스팬 L.", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "스팬의 가운데에서 아래로 누르는 하중.", facts: () => [["파괴 시의 F", `${Bd.F} N`]] },
  tensionface: { text: "아랫면은 인장을 받습니다. 응력은 스팬 가운데인 이곳이 가장 높고, 균열은 이 면의 결함에서 시작됩니다.", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "탄소 골격은 지그재그입니다. C–C–C 각은 약 109°입니다.", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "각 탄소에 수소 원자 두 개.", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "폴리에틸렌의 반복 단위 하나: 탄소 둘, 수소 넷.", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["100 000 g/mol에서의 DP", r0(M.PE_DP)]] },
  linear: { text: "선형 사슬: 사슬 사이에는 약한 힘뿐입니다.", facts: () => [['examples', "HDPE, PVC, 나일론"]] },
  branched: { text: "가지형 사슬: 곁가지 때문에 촘촘하게 쌓이지 못합니다.", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "가교형 사슬: 이웃 사이의 공유 결합(빨간색)이 미끄러지지 못하게 합니다.", facts: () => [['example', "가황 고무"]] },
  network: { text: "망상: 모든 단위가 3차원으로 결합되어 있습니다.", facts: () => [['examples', "에폭시, 페놀 수지"]] },
  amorphous: { text: "비정질 고분자: 녹는 도약은 없고 유리 전이에서 기울기만 변합니다.", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "반결정질 고분자: T_g에서 꺾이고, 결정이 녹으면서 T_m 부근에서 서서히 뜁니다. 가상의 곡선입니다.", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "고무 같고, 일부는 결정질" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "이상적인 완전 결정질 고분자: 녹는점에서 급격히 뜁니다.", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "취성 고분자: 뻣뻣하고 거의 직선이며, 몇 퍼센트의 변형률에서 부러집니다. 가상의 곡선입니다.", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[0] * 100}%에서 ${M.PSS.brittle.at(-1)[1]} MPa`]] },
  plastic: { text: "소성 고분자: 항복하고, 목이 생기고, 사슬이 정렬되며 목이 퍼지다가 마침내 부러집니다. 가상의 곡선입니다.", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["파괴 변형률", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "탄성체: 부드럽게 늘어나고, 놓으면 회복됩니다. 가상의 곡선입니다.", facts: () => [["파괴 변형률", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "기지: 섬유를 제자리에 잡고, 전단으로 하중을 섬유에 전달하며, 섬유를 보호합니다.", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "연속적이고 정렬된 유리 섬유: 기지보다 훨씬 뻣뻣하고 강합니다.", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "하중은 섬유 방향으로, 그다음 섬유와 수직 방향으로 걸립니다.", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "종방향 탄성 계수: 혼합 법칙. 섬유와 기지가 변형률을 나눠 갖습니다.", facts: () => [["V_f = 0.4에서의 E_cl", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "횡방향 탄성 계수: 섬유와 기지가 응력을 나눠 갖고, 무른 기지가 지배합니다.", facts: () => [["V_f = 0.4에서의 E_ct", `${f(M.E_CT)} GPa`]] },
};
