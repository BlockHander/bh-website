// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "10장", title: "모형에서 물질로", sub: "삼각형 위의 결합, 그리고 그것이 만드는 것",
    body: `
      <p class="lede">이온 결합, 공유 결합, 금속 결합은 이상화된 극한인 모형입니다. 실제 물질은 그 사이 어딘가에 있으며, 물질이 어디에 놓이는지가 그 물질이 재료로서 어떻게 행동하는지를 설명합니다.</p>
      <p>그림은 그 중간을 나타낸 지도인 <b>결합 삼각형</b>입니다. 각 물질의 자리는 두 수로 찾습니다. 원소들의 전기 음성도의 평균과 그 차이입니다. 빨간 표시가 소금에서 황동까지 움직입니다.</p>
      <p>IB 화학을 위한 이 단원은 삼각형을 읽고, 결합을 성질과 연결한 뒤, 의도적으로 만든 두 가지 재료로 넘어갑니다. 금속을 섞은 합금과, 작은 분자로 첨가 중합으로, 그리고 (HL에서는) 축합 중합으로 만든 긴 사슬인 고분자입니다.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "결합 삼각형",
  },
  {
    kicker: "구조 2.4 · IB 화학", title: "결합 삼각형", sub: "세 칸이 아니라 연속체입니다",
    body: `
      <p class="lede">결합은 연속체로 설명하는 것이 가장 좋습니다. 이온 결합, 공유 결합, 금속 결합은 그 세 극한이며 대부분의 물질은 그 사이에 놓입니다.</p>
      <ul><li><b>이온 결합:</b> 전자가 이동하며 이온의 격자를 이룹니다. 전기 음성도가 매우 다른 원소, 곧 금속과 비금속입니다.</li>
      <li><b>공유 결합:</b> 원자 사이에서 전자가 쌍으로 공유됩니다. 전기 음성도가 높고 비슷한 비금속입니다.</li>
      <li><b>금속 결합:</b> 전자가 양이온 격자 전체에 비편재화됩니다. 전기 음성도가 낮고 비슷한 금속입니다.</li></ul>
      <p><b>결합 삼각형</b>(판 아르켈–케텔라르 삼각형)은 이원 물질을 두 좌표로 놓으며, 둘 다 두 원소의 전기 음성도 χ에서 나옵니다.</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>꼭짓점은 극단입니다. 왼쪽 아래는 전기 음성도가 가장 낮은 원소인 세슘(${f(M.TRI.lo, 1)})으로 순수한 금속 결합입니다. 오른쪽 아래는 가장 높은 플루오린(${f(M.TRI.hi, 1)})으로 F<sub>2</sub>의 순수한 공유 결합입니다. 맨 위는 가능한 가장 큰 차이(${f(M.TOP[1], 1)})인 플루오린화 세슘으로 가장 이온적입니다.</p>
      <p>위로 갈수록 결합은 더 이온적이 되고, 아래쪽을 따라서는 금속에서 공유로 이어집니다. 영역들은 서로 스며듭니다. 극성 공유 결합이 가운데 띠를 채웁니다. 그림의 선(Δχ ≈ ${f(M.ZONE.ionic, 1)} 위가 이온)은 읽는 데 도움을 줄 뿐입니다.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "세 극한, 하나의 지도",
  },
  {
    kicker: "구조 2.4 · IB 화학", title: "물질의 위치 찾기", sub: "전기 음성도 두 개, 점 하나",
    body: `
      <p class="lede">이원 화합물의 자리를 찾으려면 각 원소의 전기 음성도(자료집에 소수 첫째 자리까지 나와 있습니다)를 찾아 평균과 차이를 구합니다.</p>
      <p><b>예.</b> 염화 나트륨: χ(Na) = ${f(M.EN.Na, 1)}, χ(Cl) = ${f(M.EN.Cl, 1)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>삼각형의 높은 곳: 이온입니다.</p>
      <p><b>예.</b> 염화 알루미늄: 평균 (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}, Δχ = ${f(AlCl.d, 1)}. 금속과 비금속이지만 극성 공유 띠에 놓이며, 실제로 AlCl<sub>3</sub>는 낮은 온도에서 승화하고 Al<sub>2</sub>Cl<sub>6</sub> 분자를 이룹니다. 이온성이 아니라 공유성 물질처럼 행동합니다.</p>
      <table class="data">
        <tr><th>물질</th><th>평균 χ</th><th>Δχ</th><th>영역</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>원소는 차이가 0이므로 아래쪽 가장자리에 놓입니다. 황동(${CuZn.f}) 같은 합금은 왼쪽 아래에 놓여 평균 ${f(CuZn.avg, 2)}, Δχ ${f(CuZn.d, 1)}으로 금속입니다.</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "가로축은 평균, 세로축은 차이",
  },
  {
    kicker: "구조 2.4 · IB 화학", title: "결합으로 보는 성질", sub: "소금이 녹고 구리가 전기를 통하는 이유",
    body: `
      <p class="lede">재료의 성질은 결합과 구조에서 나옵니다. 무엇이 입자를 붙들고 있는지, 그리고 그 안에 전하를 나를 수 있는 자유로운 것이 있는지입니다.</p>
      <table class="data">
        <tr><th>물질</th><th>결합과 구조</th><th>녹는점(°C)</th><th>고체일 때 전도</th><th>액체일 때</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>분자성 공유 물질</b>(I<sub>2</sub>): 분자 안은 강한 결합이고 분자 사이는 약한 분자 간 힘입니다. 녹는점이 낮고 휘발성이며, 이온이나 자유 전자가 없어 전기가 통하지 않습니다.</li>
      <li><b>이온 물질</b>(NaCl): 격자 전체에 걸친 강한 정전기적 인력입니다. 녹는점이 높고 잘 부서집니다. 고체에서는 이온이 움직일 수 없으므로 녹았거나 녹아 있을 때만 전기가 통합니다.</li>
      <li><b>금속</b>(Cu): 비편재화된 전자의 바다 속의 양이온입니다. 고체와 액체 모두 전기가 통하고, 전성과 연성이 있습니다.</li>
      <li><b>공유 결합 네트워크</b>(SiO<sub>2</sub>): 모든 원자가 하나의 거대한 구조 안에서 강한 공유 결합으로 붙들려 있습니다. 녹는점이 매우 높고 단단하며 녹지 않고 전기가 통하지 않습니다.</li></ul>
      <p>그림에서는 네 가지를 함께 가열합니다. 아이오딘이 ${sol('iodine').mp} °C에서 가장 먼저 녹고, 염화 나트륨이 ${sol('salt').mp} °C에서 녹으며(이온이 이제 자유롭게 움직이므로 전구가 켜집니다), 구리는 ${sol('copper').mp} °C에서 녹고(전구는 처음부터 켜져 있었습니다), 이산화 규소는 ${sol('silica').mp} °C가 되어서야 녹습니다.</p>
      <p>재료는 흔히 이렇게 선택합니다. 삼각형 속 위치가 용도에 필요한 성질을 예측합니다.</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "함께 가열한 네 가지 고체",
  },
  {
    kicker: "구조 2.4 · IB 화학", title: "합금", sub: "금속을 섞어 성질을 바꾸기",
    body: `
      <p class="lede"><b>합금</b>은 금속과 다른 금속 또는 비금속의 혼합물입니다. 금속 결합이 비편재화된 전자와 함께 합금을 붙들고 있어 여전히 전기가 통하지만, 성질은 순수한 금속과 다릅니다.</p>
      <p>순수한 금속에서는 양이온의 크기가 모두 같아 규칙적인 층으로 쌓여 있습니다. 힘을 가하면 금속 결합을 끊지 않고 한 층이 다른 층 위로 미끄러질 수 있어, 금속은 전성과 연성이 있지만 무릅니다.</p>
      <p>합금에서는 크기가 다른 원자가 층을 비틀어 놓습니다. 한 층이 다음 층 옆으로 더는 매끄럽게 미끄러질 수 없어 같은 힘으로 조금밖에 움직이지 않습니다. 그래서 합금은 대개 주된 금속보다 <b>더 단단하고 강합니다</b>. 부식에 더 강한 것도 있고, 많은 합금은 순수한 금속보다 낮은 온도 범위에서 녹습니다.</p>
      <table class="data">
        <tr><th>합금</th><th>구성</th><th>용도</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>첨가된 원자는 금속 자신의 원자 일부를 대신하거나(황동에서 구리 ${M.RAD.Cu} pm 대신 아연, 반지름 ${M.RAD.Zn} pm), 훨씬 작다면 원자 사이의 틈에 끼어 들어갑니다(강철에서 철 원자 ${M.RAD.Fe} pm 사이의 탄소, ${M.RAD.C} pm). 어느 쪽이든 층의 규칙성이 흐트러집니다.</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "층이 미끄러지기도, 걸리기도 합니다",
  },
  {
    kicker: "구조 2.4 · IB 화학", title: "고분자", sub: "반복 단위로 이루어진 긴 사슬",
    body: `
      <p class="lede"><b>고분자</b>는 <b>단위체</b>라고 하는 많은 작은 분자가 공유 결합으로 이어져 만들어진 매우 큰 분자, 곧 거대 분자입니다. 사슬에서 반복되는 부분이 <b>반복 단위</b>입니다.</p>
      <p>천연 고분자에는 단백질(아미노산으로), 녹말과 셀룰로스(포도당으로), DNA가 있습니다. 합성 고분자인 플라스틱에는 폴리(에텐), PVC, 나일론, 폴리에스터가 있습니다.</p>
      <p>고분자 시료는 길이가 다른 사슬의 혼합물이므로 상대 분자량은 평균입니다.</p>
      <p><b>예.</b> 폴리(에텐)은 C<sub>2</sub>H<sub>4</sub>인 에텐으로 만들며 <i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}입니다. <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')}인 사슬에는 약 다음만큼 들어 있습니다.</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>분자 간 힘으로 서로 붙들린 길고 엉킨 사슬이 플라스틱에 쓸모 있는 성질을 줍니다. 낮은 밀도, 강도, 유연성, 화학 물질과 부식에 대한 저항, 전기 절연성입니다.</p>
      <p>같은 안정성이 문제이기도 합니다. 대부분의 합성 고분자는 생분해되지 않습니다. 매립지와 바다에 수백 년 동안 남고, 태우면 독성 기체가 나올 수 있습니다. 사용을 줄이고 재사용하고 (수지 식별 코드에 따라 분류해) 재활용하는 것이 모두 도움이 됩니다.</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "단위체가 이어져 사슬이 됩니다",
  },
  {
    kicker: "구조 2.4 · IB 화학", title: "첨가 중합체", sub: "알켄이 이중 결합을 엽니다",
    body: `
      <p class="lede">탄소–탄소 이중 결합이 있는 단위체는 원자를 잃지 않고 이어질 수 있습니다. 각 C=C의 π 결합이 열리고, 그 전자가 이웃 단위체와 새 σ 결합을 이룹니다. <b>첨가 중합</b>입니다.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>고분자에는 C=C 이중 결합이 없습니다. 사슬은 C–C 단일 결합으로 이어져 있고 단위체의 모든 원자가 그대로 있습니다. 그래서 반복 단위는 단위체와 같은 원자, 같은 <i>M</i><sub>r</sub>를 가집니다.</p>
      <table class="data">
        <tr><th>단위체</th><th>CH<sub>2</sub>=CHX의 치환기 X</th><th>고분자</th><th>용도</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>그림에서는 에텐 분자 세 개(위)와 클로로에텐 분자 세 개(아래)가 중합합니다. 각 π 결합(빨간색)이 열리고, C–C 결합 길이는 ${f(1.34, 2)} Å에서 ${f(1.54, 2)} Å으로 늘어나며, 새 결합이 단위체를 잇습니다.</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "에텐의 중합",
  },
  {
    kicker: "구조 2.4 · IB 화학", title: "반복 단위와 단위체", sub: "고분자를 거꾸로 읽기",
    body: `
      <p class="lede">첨가 중합체의 반복 단위는 탄소 원자 두 개 길이이며, 단위체에서 이중 결합을 이루던 두 탄소가 치환기와 함께 있습니다. 대괄호 안에 그리고, 사슬의 나머지와 이어지는 결합이 대괄호를 가로지르며, 아래 첨자 <i>n</i>을 붙입니다.</p>
      <p><b>단위체에서 고분자로.</b> C=C를 가로로 놓고 치환기를 위아래에 둔 단위체를 그립니다. 이중 결합을 단일 결합으로 바꾸고, 양 끝에서 결합을 하나씩 내고, 대괄호로 묶습니다.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>고분자에서 단위체로.</b> 주 사슬에서 반복되는 탄소 두 개짜리 구간을 찾아 치환기와 함께 꺼내고, 두 탄소 사이에 이중 결합을 되돌립니다. –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– 사슬은 CH<sub>2</sub>=CHCH<sub>3</sub>인 프로펜에서 나옵니다.</p>
      <p><b>예.</b> PVC 시료의 평균 <i>M</i><sub>r</sub>가 ${M.PVC_MR.toLocaleString('en-US')}입니다. C<sub>2</sub>H<sub>3</sub>Cl인 클로로에텐의 <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}이므로, 사슬 하나에는 평균 ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)}개의 반복 단위가 들어 있습니다.</p>
      <p>치환기에 따라 성질이 다릅니다. PVC의 극성 C–Cl 결합은 폴리(에텐)의 사슬끼리 끌어당기는 것보다 이웃 사슬을 더 세게 끌어당기므로 PVC는 더 단단하고 뻣뻣합니다.</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "클로로에텐의 중합",
  },
  {
    kicker: "구조 2.4 · IB 화학 HL", title: "축합 중합체: 폴리에스터", sub: "이어질 때마다 작은 분자가 떨어져 나옵니다",
    body: `
      <p class="lede"><b>축합 중합</b>에서는 작용기를 두 개씩 가진 단위체가 끝과 끝으로 이어지며, 새 결합이 생길 때마다 작은 분자, 보통 물(또는 산 염화물에서는 HCl)이 떨어져 나옵니다.</p>
      <p>사슬이 양쪽으로 계속 자랄 수 있도록 각 단위체는 <i>양쪽</i> 끝에 작용기가 있어야 합니다.</p>
      <p><b>폴리에스터</b>는 <b>이카복실산</b>과 <b>다이올</b>로 만들어집니다. 산의 –COOH와 알코올의 –OH가 반응합니다. 산은 OH를, 알코올은 H를 잃고 함께 물로 떨어져 나가며, <b>에스터 결합</b> –COO–이 단위체를 잇습니다.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>예.</b> 음료 병과 폴리에스터 섬유에 쓰이는 PET는 벤젠-1,4-다이카복실산(<i>M</i><sub>r</sub> ${f(M.TPA, 2)})과 에테인-1,2-다이올(<i>M</i><sub>r</sub> ${f(M.DIOL, 2)})로 만듭니다. 반복 단위가 하나 생길 때마다 물 분자 두 개가 떨어져 나갑니다.</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>첨가 중합체와 달리 반복 단위는 그것을 만든 단위체들보다 원자가 적습니다.</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "에스터 결합과 물",
  },
  {
    kicker: "구조 2.4 · IB 화학 HL", title: "폴리아마이드와 가수 분해", sub: "아마이드 결합의 형성과 분해",
    body: `
      <p class="lede"><b>폴리아마이드</b>는 이카복실산과 <b>다이아민</b>으로 만들어집니다. –COOH와 –NH<sub>2</sub>가 반응하며 물을 잃고 <b>아마이드 결합</b> –CONH–을 이룹니다.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>예.</b> 나일론-6,6은 헥세인이산(<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)})과 헥세인-1,6-다이아민(<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)})으로 만들며, 각각 탄소 원자가 여섯 개여서 그런 이름이 붙었습니다. 반복 단위의 <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}이므로, <i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')}인 사슬에는 약 ${f(M.NYLON_N, 0)}개가 들어 있습니다.</p>
      <p>한 사슬의 N–H와 다음 사슬의 C=O 사이의 수소 결합이 폴리아마이드를 튼튼하게 합니다. 밧줄과 직물에 쓰는 나일론, 방탄복에 쓰는 케블라(사슬에 벤젠 고리가 있음)가 그렇습니다.</p>
      <p>단백질은 천연 폴리아마이드입니다. 아마이드(펩타이드) 결합으로 이어진 아미노산입니다. 녹말과 셀룰로스는 포도당의 축합 중합체입니다.</p>
      <p>축합은 되돌릴 수 있습니다. <b>가수 분해</b>는 보통 산이나 알칼리, 또는 효소를 써서 각 결합에 물을 더해 폴리에스터나 폴리아마이드를 다시 단위체로 끊습니다. 그림은 각 반복의 끝에서 이를 보여 줍니다. 단백질이 소화되는 방식이며, 축합 중합체가 첨가 중합체보다 더 쉽게 분해될 수 있는 이유입니다.</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "아마이드 결합의 형성과 가수 분해",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "판 아르켈–케텔라르 결합 삼각형. 가로축: 두 원소의 평균 전기 음성도. 세로축: 그 차이.", facts: () => [["왼쪽 아래", `Cs(χ ${f(M.TRI.lo, 1)}): 금속`], ["오른쪽 아래", `F(χ ${f(M.TRI.hi, 1)}): 공유`], ['top', `CsF(Δχ ${f(M.TOP[1], 1)}): 이온`]] },
  ionicZone: { text: "전기 음성도의 큰 차이: 전자가 이동하여 격자 속의 이온이 됩니다.", facts: () => [['roughly', `Δχ가 ${f(M.ZONE.ionic, 1)} 이상`]] },
  metalZone: { text: "낮은 평균과 작은 차이: 금속 두 개, 또는 하나. 전자가 양이온 격자 전체에 비편재화됩니다.", facts: () => [['roughly', `평균 ${f(M.ZONE.split, 1)} 미만, Δχ ${f(M.ZONE.cov, 1)} 미만`]] },
  covZone: { text: "높은 평균과 작은 차이: 전자쌍을 공유하는 비금속.", facts: () => [['roughly', `평균 ${f(M.ZONE.split, 1)} 이상, Δχ ${f(M.ZONE.cov, 1)} 미만`]] },
  subs: { text: "일곱 가지 물질, 각각 두 원소로 자리가 정해집니다.", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "표시가 지금 놓여 있는 물질.", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["평균 χ", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "이온 극한: 양이온과 음이온이 격자를 이루며 모든 방향으로 정전기적 인력으로 붙들려 있습니다.", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "금속 극한: 어느 한 원자에도 속하지 않는 비편재화된 전자의 바다 속의 양이온.", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "공유 극한: 똑같은 두 원자 사이에 똑같이 공유된 전자쌍.", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "네 시료 아래에서 온도가 오르내리는 가열판.", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}: ${S.type}. 전기가 통하면 전구가 켜집니다.`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["녹는점", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["지금은 전기를 통합니다", yes(M.conducts(S, T))]]; } }])),
  force: { text: "두 시료의 맨 위층에 가해지는 같은 힘.", facts: () => [] },
  pure: { text: "순수한 금속: 똑같은 양이온이 규칙적인 층을 이룹니다. 밀면 층이 서로 미끄러지고 금속 결합이 다시 형성됩니다. 전성과 연성이 있습니다.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "합금: 크기가 다른 원자(파란색)가 층을 비틀어 서로 쉽게 미끄러지지 못합니다. 더 단단하고 강합니다.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "고분자: 단위체가 공유 결합으로 이어진 하나의 긴 사슬.", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["결합한 단위체", `${n}`], ["Mr(폴리(에텐)으로 계산)", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "단위체: 사슬에 이어질 차례를 기다리는 작은 분자(여기서는 에텐, CH₂=CH₂).", facts: () => [["에텐의 Mr", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "각 C=C 이중 결합의 π 결합. 첨가 중합에서는 끊어지고, 그 전자가 단위체 사이의 새 결합을 이룹니다.", facts: s => [["남은 π 결합", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "각 단위체를 다음 단위체에 잇는 새 C–C σ 결합.", facts: () => [["C–C 길이", "1.54 Å"], ["C=C 길이", "1.34 Å"]] },
  repeat: { text: "반복 단위: 한 단위체의 두 탄소가 치환기와 함께 대괄호로 묶이고, 사슬로 이어지는 결합이 대괄호를 가로지릅니다.", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "에텐이 중합하여 폴리(에텐)이 되는 과정.", facts: () => [["단위체 Mr", f(M.M_ETHENE, 2)], ["반복 단위 Mr", f(M.M_ETHENE, 2)]] },
  pvc: { text: "클로로에텐(염화 바이닐)이 중합하여 PVC가 됩니다.", facts: () => [["단위체 Mr", f(M.M_VC, 2)], ["반복 단위 Mr", f(M.M_VC, 2)]] },
  water: { text: "산의 OH와 알코올 또는 아민의 H가 함께 물 분자로 떨어져 나갑니다: 축합.", facts: s => [["떨어져 나온 물", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "아직"], ["물의 Mr", f(M.M_WATER, 2)]] },
  links: { text: "축합이 만드는 결합: 폴리에스터의 에스터 결합 –COO–, 폴리아마이드의 아마이드 결합 –CONH–. 가수 분해가 이를 다시 끊습니다.", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "생성되지 않음"]] },
  ester: { text: "이카복실산(회색)과 다이올(흰색)이 에스터 결합을 이룹니다.", facts: () => [["PET 반복 단위 Mr", f(M.PET_UNIT, 2)]] },
  amide: { text: "이카복실산(회색)과 다이아민(흰색)이 아마이드 결합을 이룹니다.", facts: () => [["나일론-6,6 반복 단위 Mr", f(M.NYLON_UNIT, 2)]] },
};
