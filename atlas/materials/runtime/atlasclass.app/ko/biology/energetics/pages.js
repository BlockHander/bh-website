// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "3장", title: "세포 에너지론", sub: "효소, 빛, 호흡",
    body: `
      <p class="lede">세포는 질서가 매우 잘 잡힌 계이고, 질서를 유지하려면 에너지가 듭니다. 모든 생물은 에너지를 꾸준히 공급받아야 하며, 효소가 진행하는 반응으로 그것을 얻습니다.</p>
      <p>왼쪽에서는 <b>엽록체</b>가 빛에너지를 포획해 포도당에 저장하고 O<sub>2</sub>를 내놓습니다. 오른쪽에서는 <b>미토콘드리아</b>가 그 O<sub>2</sub>로 포도당을 분해해 다시 CO<sub>2</sub>와 H<sub>2</sub>O로 되돌리고, 방출된 에너지를 세포가 쓰는 분자인 <b>ATP</b>에 저장합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>광합성은 이 식을 거꾸로, 빛의 힘으로 진행합니다. 물질은 고리를 따라 돌지만 에너지는 그렇지 않습니다. 에너지는 빛으로 들어와 열로 나갑니다.</p>
      <p>이 장에서는 각 단계를 빠르게 만드는 효소, ATP가 일을 할 수 있게 하는 에너지 연결, 그리고 광합성과 세포호흡이라는 두 경로를 하나씩 뜯어 봅니다.</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "물질은 순환하고, 에너지는 흐른다",
  },
  {
    kicker: '3.1', title: "효소", sub: "한 가지 기질에 맞는 주머니",
    body: `
      <p class="lede"><b>효소</b>는 촉매이며 거의 항상 단백질입니다. 소모되지 않으면서 한 가지 반응의 속도를 높입니다.</p>
      <p>효소가 작용하는 분자가 <b>기질</b>입니다. 기질은 <b>활성 부위</b>에 결합합니다. 활성 부위는 접힌 단백질에서 아미노산 곁사슬이 둘러싼 주머니 모양의 부분입니다. 반응이 일어나려면 기질의 <b>모양과 전하</b>가 활성 부위와 맞아야 합니다. 양전하를 띤 곁사슬은 기질의 음전하 부위를 끌어당기고, 비극성 부분은 비극성 부분을 붙잡습니다.</p>
      <p>그래서 효소는 <b>특이적</b>입니다. 그림에서 파란 분자는 모양이 맞지 않아 그냥 지나가 버리고 아무 일도 일어나지 않습니다.</p>
      <p>기질이 결합하면 효소의 모양이 약간 변하며 기질을 감쌉니다. 이것이 <b>유도 적합</b>입니다. 효소–기질 복합체는 끊어질 결합에 힘을 가하고, 생성물이 방출되면 효소는 변하지 않은 채 다른 기질을 받을 수 있습니다.</p>
      <p>활성 부위의 모양은 단백질의 3차원 접힘에서 나오므로, 접힘을 바꾸는 것은 무엇이든 효소가 할 수 있는 일을 바꿉니다(3.2).</p>
`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "결합, 적합, 반응, 방출",
  },
  {
    kicker: '3.1', title: "장벽 낮추기", sub: "활성화 에너지",
    body: `
      <p class="lede">에너지를 방출하는 반응이라도 먼저 언덕을 넘어야 합니다. 그 언덕의 높이가 <b>활성화 에너지</b> <i>E</i><sub>a</sub>입니다.</p>
      <p>그림은 반응 경로를 따라 자유 에너지 <i>G</i>를 나타냅니다. 효소가 없으면(검은색) <i>E</i><sub>a</sub> = ${P.Ea} kJ/mol이고, 장벽을 넘을 만큼 에너지를 가진 분자가 적어 반응이 느립니다. 효소(빨간색)는 <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol인 경로를 제공하며, 훨씬 많은 분자가 넘어갑니다.</p>
      <table class="data">
        <tr><th></th><th>효소 없음</th><th>효소 있음</th></tr>
        <tr><td>활성화 에너지 (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>반응의 Δ<i>G</i> (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>이 장벽들에서는 체온에서 촉매 반응이 약 ${sci(M.SPEEDUP)}배 빠르게 진행됩니다.</p>
      <p>효소가 바꾸지 <b>않는</b> 것은 반응물과 생성물의 에너지, 즉 Δ<i>G</i>와 반응이 진행되는 방향입니다. 효소는 어차피 일어날 반응의 속도를 높일 뿐, 에너지가 필요한 반응을 저절로 일어나게 할 수는 없습니다.</p>
`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "같은 반응, 더 낮은 언덕",
  },
  {
    kicker: '3.2', title: "온도와 pH", sub: "효소마다 최적 조건이 있다",
    body: `
      <p class="lede">효소는 <b>최적</b> 온도와 pH에서 가장 빠르게 작용합니다. 여기서 벗어나면 속도가 떨어집니다.</p>
      <p><b>온도.</b> 온도가 오르면 분자가 빨라져 더 자주, 더 큰 에너지로 충돌합니다. 그래서 최적 온도보다 낮을 때는 10 °C 오를 때마다 속도가 흔히 약 ${M.TEMP.q10}배로 늘어납니다. 최적 온도를 넘으면 열이 단백질의 모양을 유지하는 수소 결합과 그 밖의 약한 상호작용을 끊어 활성 부위가 모양을 잃고, 속도가 급격히 떨어집니다. 이것이 <b>변성</b>입니다. 그림에서 최적 온도는 사람의 효소에 전형적인 약 ${Math.round(M.T_OPT)} °C입니다.</p>
      <p><b>Q<sub>10</sub>.</b> 10 °C 변화에 대한 속도 변화의 배율입니다. 어떤 반응이 ${Q.T1} °C에서 ${Q.r1} μmol/min, ${Q.T2} °C에서 ${Q.r2} μmol/min이라면:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH.</b> H<sup>+</sup> 농도는 곁사슬의 전하를 바꾸고, 그에 따라 단백질의 접힘과 활성 부위의 전하가 달라집니다. 펩신은 위에서 작용하고(최적 pH ${M.PH.pepsin}), 트립신은 소장에서 작용합니다(최적 pH ${M.PH.trypsin}).</p>
      <p>변성은 때로 가역적입니다. 조건이 돌아올 때 모양도 돌아오면 활성도 회복됩니다.</p>
`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "온도 및 pH에 따른 반응 속도",
  },
  {
    kicker: '3.2', title: "농도와 저해제", sub: "활성 부위를 채우는 것",
    body: `
      <p class="lede">기질이 많아질수록 어느 순간이든 더 많은 활성 부위가 채워지므로 반응 속도가 빨라집니다. 거의 모든 활성 부위가 차면 속도는 더 오르지 않고 <b>V<sub>max</sub></b>(여기서는 ${M.MM.Vmax} μmol/min)에 머뭅니다.</p>
      <p>이 단계에서는 <b>효소</b>를 더 넣어야만 속도가 빨라집니다. 기질이 충분하면 반응 속도는 효소 농도에 비례합니다. 생성물이 쌓이면 알짜 반응도 느려집니다.</p>
      <p><b>저해제</b>는 반응 속도를 낮춥니다.</p>
      <table class="data">
        <tr><th></th><th>결합 위치</th><th>기질을 더 넣으면</th></tr>
        <tr><td>경쟁적 저해</td><td>활성 부위</td><td>경쟁에서 이김: V<sub>max</sub> 동일</td></tr>
        <tr><td>비경쟁적 저해</td><td>다른 부위(알로스테릭)</td><td>도움이 안 됨: V<sub>max</sub> 감소</td></tr>
      </table>
      <p><b>경쟁적 저해제</b>는 기질과 모양이 비슷해 활성 부위를 차지합니다. [S]가 높으면 기질이 대부분의 부위를 차지하므로 파란 곡선은 여전히 ${M.MM.Vmax}을(를) 향해 올라갑니다. <b>비경쟁적 저해제</b>는 <b>알로스테릭 부위</b>에 결합해 효소의 모양을 바꾸고, 활성 부위가 더는 작동하지 못하게 합니다. 기질을 아무리 더해도 빨간 곡선은 ${M.MM.VmaxNon}에서 멈춥니다.</p>
      <p>세포는 이를 활용합니다. 경로의 최종 산물이 첫 번째 효소를 알로스테릭하게 저해하는 경우가 많습니다(<b>되먹임 저해</b>). 또 많은 효소는 작동 형태를 갖추기 위해 <b>보조 인자</b>(Mg<sup>2+</sup> 같은 금속 이온)나 <b>보조 효소</b>(흔히 비타민에서 얻는 유기 분자)가 필요합니다.</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "[S]에 따른 반응 속도와 두 가지 저해제",
  },
  {
    kicker: '3.3', title: "세포 에너지", sub: "ATP는 저절로 일어나지 않는 일을 대신 치른다",
    body: `
      <p class="lede">생명은 질서가 있고, 질서는 저절로 유지되지 않습니다. 생명 시스템에는 <b>끊임없는 에너지 공급</b>이 필요합니다. 에너지는 연속된 경로를 따라 전달되며, 단계마다 일부가 열로 손실됩니다.</p>
      <p>이것은 열역학 제2법칙에 어긋나지 않습니다. 세포는 더 질서 있어지지만, 열과 더 단순한 분자(CO<sub>2</sub>, H<sub>2</sub>O)가 방출되면서 주변은 더 무질서해집니다. 에너지 공급이 끊기면 질서가 무너지고 생물은 죽습니다.</p>
      <p>Δ<i>G</i> &lt; 0인 반응은 에너지를 방출하며(<b>발열 반응(엑서고닉)</b>) 저절로 진행될 수 있습니다. Δ<i>G</i> &gt; 0인 반응은 에너지가 필요합니다(<b>흡열 반응(엔더고닉)</b>). 세포는 엔더고닉 반응을 엑서고닉 반응, 보통 <b>ATP</b>의 가수분해와 <b>짝지어</b> 진행합니다.</p>
      <p><b>예.</b> 글루탐산과 암모니아로 글루타민 만들기:</p>
      <table class="data">
        <tr><th>반응</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>글루탐산 + NH<sub>3</sub> → 글루타민</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>짝지은 반응</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>이 짝지음은 화학적입니다. ATP가 마지막 인산기를 글루탐산에 넘기면, 인산화된 글루탐산은 덜 안정해져 NH<sub>3</sub>와 반응하고 인산기는 떨어져 나갑니다. 이 둘을 합친 Δ<i>G</i>는 0보다 작으므로 반응이 진행됩니다.</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "짝지음: ATP가 글루타민 합성을 이끈다",
  },
  {
    kicker: '3.4', title: "명반응", sub: "빛, 전자 전달계, 그리고 양성자 기울기",
    body: `
      <p class="lede">엽록체의 틸라코이드 막에서 빛에너지가 ATP와 NADPH의 화학 에너지로 바뀝니다.</p>
      <p><b>빛 흡수.</b> <b>광계 II</b>와 <b>광계 I</b>의 엽록소가 빛을 흡수하면 전자가 더 높은 에너지 준위로 들뜹니다. 다른 색소(엽록소 <i>b</i>, 카로티노이드)는 다른 파장을 흡수해 에너지를 넘겨 줍니다. 이렇게 다양한 분자가 있어 식물이 이용하는 빛의 범위가 넓어집니다.</p>
      <p><b>전자 전달계.</b> 들뜬 전자는 PS II를 떠나 운반체를 따라 PS I으로 가서 다시 들뜨고, 이어 NADP<sup>+</sup>로 넘어가 <b>NADPH</b>를 만듭니다. PS II는 물을 분해해 전자를 보충합니다: 2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>. O<sub>2</sub>는 바로 여기서 나옵니다.</p>
      <p><b>화학삼투.</b> 전자의 에너지가 H<sup>+</sup>를 틸라코이드 내부 공간으로 퍼 올리고, 물 분해로도 그곳에 더 많이 더해집니다. 내강은 약 pH ${M.PH_THY.lumen}, 스트로마는 약 pH ${M.PH_THY.stroma}가 되어 안쪽의 H<sup>+</sup>가 ${M.PH_FOLD.toLocaleString('en')}배 많습니다. H<sup>+</sup>는 <b>ATP 합성효소</b>를 통해서만 밖으로 흘러 나갈 수 있고, 이 흐름이 회전자를 돌리며 그 회전으로 스트로마 쪽에서 ADP와 P<sub>i</sub>로부터 ATP가 만들어집니다.</p>
      <p>광합성은 원핵생물(시아노박테리아)에서 처음 진화했고, 이들이 내놓은 O<sub>2</sub>가 지구의 대기를 바꿨습니다. 엽록체는 이런 세포의 후손입니다.</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "틸라코이드 막",
  },
  {
    kicker: '3.4', title: "캘빈 회로", sub: "당으로 고정된 탄소",
    body: `
      <p class="lede">스트로마에서는 명반응에서 얻은 ATP와 NADPH가 <b>캘빈 회로</b>를 작동시켜 CO<sub>2</sub>로 당을 만듭니다.</p>
      <p><b>고정.</b> 루비스코 효소가 CO<sub>2</sub>를 각각 탄소 5개짜리 수용체(RuBP)에 붙이고, 생성물은 탄소 3개짜리 분자 둘로 갈라집니다.</p>
      <p><b>환원.</b> ATP와 NADPH의 전자가 이 분자들을 탄소 3개짜리 당 <b>G3P</b>로 바꿉니다.</p>
      <p><b>재생.</b> 대부분의 G3P는 ATP를 더 써서 수용체로 재배열되므로 회로가 계속될 수 있습니다. 나머지는 빠져나가 포도당 등의 분자를 만듭니다.</p>
      <p><b>계산.</b> 탄소는 보존되므로, 탄소 3개짜리 G3P 하나를 내보내려면 회로가 CO<sub>2</sub> ${Cv.co2}개를 고정해야 합니다:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>G3P당</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>포도당당(G3P 2개)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>명반응과 캘빈 회로는 서로 의존합니다. 회로는 ADP와 NADP<sup>+</sup>를 막이 다시 충전하도록 돌려보냅니다. 어두우면 ATP와 NADPH가 바닥나 회로가 멈춥니다. 중간 산물의 이름은 탄소의 흐름을 따라가기 위해서만 적었으며, 시험에는 나오지 않습니다.</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "캘빈 회로를 도는 탄소",
  },
  {
    kicker: '3.5', title: "해당 과정과 크렙스 회로", sub: "포도당 분해하기",
    body: `
      <p class="lede">세포 호흡은 포도당 속 에너지를 단계별로 방출합니다. 첫 단계들에서는 포도당의 탄소를 CO<sub>2</sub>로 떼어 내고 전자를 전달체에 싣습니다.</p>
      <p><b>해당 과정</b>은 세포질에서 일어나며 포도당을 탄소 3개짜리 <b>피루브산</b> 둘로 쪼갭니다. ATP ${G.atpIn}개를 투입하고 ${G.atpOut}개를 만들어 알짜 ATP는 ${G.atpOut - G.atpIn}개이며, NAD<sup>+</sup> ${G.nadh}개를 NADH로 환원합니다. O<sub>2</sub>는 필요하지 않습니다.</p>
      <p><b>피루브산 산화.</b> 피루브산은 미토콘드리아 기질로 운반되어 <b>아세틸-CoA</b>로 바뀌며, CO<sub>2</sub> 하나를 방출하고 NADH 하나를 만듭니다.</p>
      <p><b>크렙스 회로</b>는 기질에서 아세틸기를 CO<sub>2</sub> 2개로 산화하며 ATP, NADH, FADH<sub>2</sub>를 만듭니다. 포도당 하나당 두 번 돕니다.</p>
      <table class="data">
        <tr><th>포도당당</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>해당 과정</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>피루브산 산화</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>크렙스 회로</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>합계</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>포도당의 탄소 6개는 모두 전체 반응식의 CO<sub>2</sub> 6개로 빠져나갑니다. 지금까지 만들어진 ATP는 ${M.SUBSTRATE_ATP}개뿐이며, 에너지의 대부분은 전자를 실은 전달체 ${M.NADH_TOTAL + M.FADH2_TOTAL}개에 들어 있습니다.</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "포도당 1분자당 포도당에서 CO₂까지",
  },
  {
    kicker: '3.5', title: "산화적 인산화", sub: "전달계, 기울기, 그리고 ATP 합성효소",
    body: `
      <p class="lede">NADH와 FADH<sub>2</sub>는 미토콘드리아 내막에 있는 <b>전자 전달계</b>에 전자를 전달합니다. 원핵생물에서는 전달계가 세포막에 있습니다.</p>
      <p>전자는 전달체에서 전달체로 이동하며, 전달체마다 전자를 더 단단히 붙잡습니다. 전자가 방출하는 에너지로 H<sup>+</sup>가 기질에서 막 사이 공간으로 퍼 올려집니다. 마지막에서는 <b>O<sub>2</sub>가 최종 전자 수용체</b>로서 전자와 H<sup>+</sup>를 받아 물이 됩니다. 일부 원핵생물은 황산염이나 질산염 같은 다른 최종 수용체를 씁니다.</p>
      <p>이 기울기가 H<sup>+</sup>를 ATP 합성효소로 다시 흐르게 하고, 합성효소가 돌아가면서 ATP를 만듭니다. 엽록체와 같은 <b>화학 삼투</b>입니다. 내막이 접혀 생긴 <b>크리스타</b> 덕분에 많은 전달계가 들어갈 공간이 생깁니다.</p>
      <p><b>수득량.</b> NADH 하나당 약 ${M.RESP.perNADH} ATP, FADH<sub>2</sub> 하나당 ${M.RESP.perFADH2} ATP:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>이는 포도당의 ${M.GLUCOSE_KJ} kJ/mol 중 약 ${Math.round(M.EFFICIENCY * 100)}%가 ATP로 보존된 것입니다(${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol). 나머지는 열입니다. O<sub>2</sub>가 없으면 전달계가 막혀 멈춥니다.</p>
      <p><b>짝풀림.</b> H<sup>+</sup>가 ATP 합성효소를 거치지 않고 막을 가로질러 새어 돌아오면 전자 전달은 계속되지만 기울기의 에너지는 열로 방출됩니다. 갈색 지방은 일부러 이렇게 하여 정온동물의 체온을 유지합니다.</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "미토콘드리아 내막",
  },
  {
    kicker: '3.5', title: "발효", sub: "산소 없이 만드는 ATP",
    body: `      <p class="lede">O<sub>2</sub>가 없어도 NAD<sup>+</sup>만 있으면 해당 과정은 포도당 하나당 ATP ${M.FERM.atp}개를 만들 수 있습니다.</p>
      <p>해당 과정은 NAD<sup>+</sup>를 NADH로 바꿉니다. O<sub>2</sub>가 없어 전자 전달계가 비워지지 않으면 NADH는 그곳에서 전자를 내려놓을 수 없고, 세포는 곧 NAD<sup>+</sup>가 바닥납니다. <b>발효</b>가 이를 다시 만들어 냅니다. 피루브산(또는 그 산물)이 NADH의 전자를 받습니다.</p>
      <table class="data">
        <tr><th></th><th>피루브산이 되는 것</th><th>일어나는 곳</th></tr>
        <tr><td>젖산 발효</td><td>젖산</td><td>근육 세포, 일부 세균</td></tr>
        <tr><td>알코올 발효</td><td>에탄올 + CO<sub>2</sub></td><td>효모, 일부 세균</td></tr>
      </table>
      <p>발효 자체는 ATP를 만들지 않습니다. 해당 과정이 계속되도록 해 줄 뿐입니다. O<sub>2</sub>가 있으면 같은 포도당에서 약 ${M.ATP_TOTAL} ATP가 나오며, 이는 ${M.AEROBIC_FOLD}배입니다. 발효하는 세포는 같은 ATP를 얻으려면 포도당을 훨씬 더 빨리 소모해야 합니다.</p>
      <p>해당 과정은 거의 모든 생물에서 발견되고 O<sub>2</sub>나 막으로 둘러싸인 세포 소기관이 필요하지 않습니다. 이는 대기에 O<sub>2</sub>가 생기기 전, 아주 일찍 진화했다는 증거입니다.</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "NAD⁺ 재생",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["회전자 회전 수", (s.c / M.SYN.turn).toFixed(1)], ["생성된 ATP", `${M.atpMade(s.c)}`], ["한 바퀴당 ATP", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "식물과 조류에서 광합성이 일어나는 세포 소기관입니다. 두 겹의 막으로 된 포락 안에서 틸라코이드가 쌓인 구조에 명반응이 있고, 그 둘레의 액체인 스트로마에는 캘빈 회로가 있습니다.", facts: () => [['makes', "포도당, O₂"], ['uses', "빛, CO₂, H₂O"]] },
  mitochondrion: { text: "유산소 호흡이 일어나는 세포 소기관입니다. 크렙스 회로는 기질에서 일어나고, 전자 전달계와 ATP 합성 효소는 접힌 내막에 있습니다.", facts: () => [['makes', "ATP, CO₂, H₂O"], ['uses', "포도당, O₂"], ["포도당 1분자당 ATP", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "빛은 에너지 투입원입니다. 재활용되지 않고 에너지가 결국 열이 되므로, 이 순환에는 빛이 계속 필요합니다.", facts: () => [] },
  fuel: { text: "광합성의 생성물은 호흡의 반응물입니다.", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "호흡의 생성물은 광합성의 반응물입니다. 탄소 원자가 이 순환을 따라 돕니다.", facts: () => [] },
  atpOpen: { text: "호흡은 포도당 에너지의 일부를 ATP로 보관하고, 세포는 이를 분자 합성, 이온 수송, 운동 같은 일에 씁니다.", facts: () => [["ATP로 저장된 양", `약 ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "주머니 모양이 있는 형태로 접힌 단백질입니다. 소모되지 않고, 반응할 때마다 또 다른 기질을 받습니다.", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["촉매된 반응 수", `${M.turnovers(s.c)}`]] },
  site: { text: "활성 부위: 모양과 곁사슬의 전하가 기질과 맞는 주머니입니다. 기질이 결합하면 그 둘레에서 약간 닫힙니다(유도 적합).", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "기질이 결합해 뒤틀리고 두 생성물로 쪼개져 활성 부위를 떠납니다.", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "모양과 전하가 맞지 않는 분자는 결합할 수 없어 효소가 아무 작용도 하지 않습니다. 이것이 특이성입니다.", facts: () => [] },
  uncat: { text: "효소가 없으면 분자들이 높은 장벽을 넘어야 합니다. 한 번에 그만한 에너지를 가진 분자가 적어 반응이 느립니다.", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "효소가 있으면 장벽이 낮아져 초당 훨씬 많은 분자가 넘어갑니다. 시작과 끝은 같습니다.", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["빨라지는 배수", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "반응물에서 생성물로 가는 자유 에너지 변화입니다. 음수이면 반응이 에너지를 방출합니다. 효소는 이를 바꾸지 못합니다.", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "최적 온도보다 낮을 때는 따뜻할수록 충돌이 빨라지고, 그보다 높으면 효소가 변성되어 반응 속도가 급격히 떨어집니다.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `최댓값의 ${M.rateT(T).toFixed(2)}`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "열은 단백질의 접힘을 유지하는 약한 결합을 끊습니다. 활성 부위가 모양을 잃어 더 이상 기질과 결합할 수 없습니다.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "pH가 약 2인 위에서 작용하는 단백질 분해 효소입니다.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "pH가 약 8인 소장에서 작용하는 단백질 분해 효소입니다.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "억제제가 없으면 반응 속도는 [S]와 함께 증가하다가 활성 부위가 가득 차면 일정해집니다.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "경쟁적 억제제: [S]가 낮을 때는 느리지만, [S]가 높으면 기질이 자리를 차지해 속도가 같은 Vmax에 가까워집니다.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "비경쟁적 억제제: [S]와 관계없이 일부 효소가 작동하지 못하므로 최댓값이 낮아집니다.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "억제제가 기질과 닮아 활성 부위를 차지합니다. 억제제가 떨어지면 기질이 들어갈 수 있어, 둘이 경쟁합니다.", facts: () => [] },
  nonEnz: { text: "억제제가 활성 부위에서 떨어진 부위인 알로스테릭 부위에 결합해 효소의 모양이 바뀝니다. 기질이 더 이상 맞지 않습니다.", facts: () => [] },
  atp: { text: "아데노신 삼인산입니다. 세 인산이 서로 밀어내며, 마지막 인산을 다른 분자로 옮기면 에너지가 방출됩니다.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "글루탐산이 ATP의 인산을 받고, 이어 암모니아가 그 자리를 대신해 글루타민이 됩니다.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "이 반응은 그 자체로는 에너지가 필요하며(ΔG > 0) 일어나지 않습니다.", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "ATP를 가수분해하면 에너지가 방출됩니다(ΔG < 0).", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "짝지으면 ΔG가 더해집니다. 합이 음수이므로 짝지은 반응은 일어납니다.", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "틸라코이드 막: H⁺가 ATP 합성 효소를 통해서만 건널 수 있는 인지질 이중층입니다. 이 덕분에 기울기가 만들어집니다.", facts: () => [["내강 pH", `≈ ${M.PH_THY.lumen}`], ["스트로마 pH", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "광계 II: 색소가 빛을 흡수해 전자를 들뜨게 하고, 전자는 전달계로 떠납니다. 물에서 전자를 되찾으며 O₂와 H⁺를 내강(루멘)으로 방출합니다.", facts: () => [['gives', "들뜬 전자, O₂, H⁺"]] },
  cyt: { text: "시토크롬 복합체는 PS II에서 PS I 쪽으로 전자를 전달하고, 그 에너지로 H⁺를 루멘으로 펌프질합니다.", facts: () => [] },
  psi: { text: "광계 I이 다시 빛을 흡수해 전자를 재들뜨게 하며, NADP⁺를 환원하기에 충분합니다.", facts: () => [] },
  ndpr: { text: "NADP⁺ 환원 효소가 전자 두 개와 H⁺ 하나를 NADP⁺에 붙여 스트로마 쪽에서 NADPH를 만듭니다.", facts: () => [] },
  synthT: { text: "ATP 합성 효소: H⁺가 기울기를 따라 루멘에서 스트로마로 흐르며 회전자를 돌리고, 돌아가는 축이 머리 부분에서 ATP를 만듭니다.", facts: syn },
  eT: { text: "물에서 온 전자: PS II에서 빛에 들뜨고, 전달계를 따라가 PS I에서 다시 들뜬 뒤 NADP⁺로 갑니다.", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "H⁺는 시토크롬 펌프와 물의 분해로 루멘에 쌓입니다. ATP 합성 효소를 통해서만 돌아갈 수 있습니다.", facts: () => [["내강의 H⁺ 증가", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "엽록소와 보조 색소가 흡수하는 빛입니다.", facts: () => [] },
  waterT: { text: "PS II는 잃은 전자를 채우려고 물을 분해합니다. 광합성에서 나오는 O₂는 CO₂가 아니라 물에서 온 것입니다.", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "환원된 전자 운반체인 NADPH는 ATP와 함께 캘빈 회로로 갑니다.", facts: () => [] },
  cycle: { text: "스트로마의 캘빈 회로입니다. 탄소 골격이 순환합니다. 탄소 5개짜리 수용체가 CO₂를 받아 탄소 3개짜리 당이 되고, 다시 재생됩니다.", facts: () => [["G3P당", `CO₂ ${Cv.co2}, ATP ${M.CALVIN_ATP}, NADPH ${Cv.nadph}`]] },
  rubisco: { text: "루비스코가 CO₂를 고정합니다. 탄소 5개짜리 수용체에 붙입니다. 지구에서 가장 풍부한 단백질일 것입니다.", facts: () => [] },
  co2in: { text: "공기 중의 CO₂가 기공을 지나 스트로마로 들어옵니다.", facts: () => [["포도당 1분자당", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "명반응에서 얻은 ATP와 NADPH가 환원과 재생에 필요한 에너지를 댑니다.", facts: () => [["포도당 1분자당 ATP", `${M.PER_GLUCOSE.atp}`], ["포도당 1분자당 NADPH", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P: 이 회로가 내보내는 탄소 3개짜리 당입니다. 두 개가 모여 포도당이 되며, 설탕, 녹말, 아미노산, 지질도 만듭니다.", facts: () => [] },
  membK: { text: "미토콘드리아의 외막과 내막입니다. 피루브산은 두 막을 모두 지나 기질로 운반됩니다.", facts: () => [] },
  glycolysis: { text: "해당 과정은 세포질에서 포도당(탄소 6개)을 피루브산 두 개(각각 탄소 3개)로 쪼갭니다. ATP 2개를 쓰고 4개를 얻으며 NADH 2개가 생깁니다.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["지금까지의 순 ATP", `${v.atp}`], ["지금까지의 NADH", `${v.nadh}`]]; } },
  oxid: { text: "각 피루브산은 탄소 하나를 CO₂로 잃고, 남은 탄소 2개짜리 아세틸기는 아세틸 CoA로 크렙스 회로에 들어갑니다.", facts: () => [["포도당 1분자당", "2 CO₂, 2 NADH"]] },
  krebs: { text: "아세틸기가 탄소 4개짜리 수용체와 결합하고, 회로를 돌며 탄소 두 개가 CO₂로 나가고 수용체가 재생됩니다. 아세틸 CoA당 한 번, 포도당당 두 번 일어납니다.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["지금까지의 ATP", `${v.atp}`], ["지금까지의 NADH", `${v.nadh}`], ["지금까지의 FADH₂", `${v.fadh2}`], ["지금까지의 CO₂", `${v.co2}`]]; } },
  membM: { text: "미토콘드리아 내막은 ATP 합성 효소를 통하지 않고는 H⁺를 통과시키지 않습니다.", facts: () => [] },
  cI: { text: "복합체 I은 NADH에서 전자 두 개를 받아 H⁺를 기질 밖으로 펌프질합니다.", facts: () => [] },
  cII: { text: "복합체 II는 FADH₂에서 전자를 받지만 H⁺를 펌프질하지 않으며, 그래서 FADH₂는 NADH보다 ATP를 적게 만듭니다.", facts: () => [["FADH₂당 ATP", `≈ ${M.RESP.perFADH2}`], ["NADH당 ATP", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "복합체 III은 전자를 전달하고 H⁺를 펌프질합니다.", facts: () => [] },
  cIV: { text: "복합체 IV는 전자를 O₂에 넘기고, O₂는 H⁺와 함께 물이 되며 H⁺를 펌프질합니다. 시안화물이 이를 막으면 사슬 전체가 멈춥니다.", facts: () => [] },
  synthM: { text: "ATP 합성 효소: H⁺가 기질로 되돌아 흐르며 회전자를 돌리고, 머리 부분이 ADP와 Pᵢ로 ATP를 만듭니다.", facts: syn },
  eM: { text: "NADH(복합체 I)와 FADH₂(복합체 II)에서 나온 전자가 전달계를 따라 O₂로 갑니다.", facts: () => [] },
  hM: { text: "막 사이 공간으로 펌프질된 H⁺입니다. 이들이 ATP 합성 효소를 통해 돌아올 때 세포 ATP의 대부분이 만들어집니다.", facts: () => [] },
  oxygen: { text: "O₂는 최종 전자 수용체입니다. 없으면 전자가 갈 곳이 없어 전달계가 막히고 펌프질이 멈춥니다.", facts: () => [] },
  nadhM: { text: "해당 과정, 피루브산 산화, 크렙스 회로에서 전자를 실은 운반체입니다.", facts: () => [["포도당 1분자당 NADH", `${M.NADH_TOTAL}`], ["포도당 1분자당 FADH₂", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "위의 막은 크리스타 하나의 작은 일부입니다.", facts: () => [] },
  fermGly: { text: "NAD⁺를 쓸 수 있는 한, 해당 과정은 O₂ 없이도 계속되어 포도당당 ATP 2개를 만듭니다.", facts: () => [["포도당 1분자당 ATP", `${M.FERM.atp}`]] },
  fermStation: { text: "발효: 피루브산이 NADH의 전자를 받아 젖산이 됩니다(효모에서는 에탄올과 CO₂).", facts: () => [["여기서 만들어지는 ATP", '0']] },
  nadLoop: { text: "같은 NAD⁺ 분자가 순환합니다. 해당 과정에서 채워지고 발효에서 비워집니다. 이 순환이 없으면 해당 과정이 멈춥니다.", facts: () => [] },
  yieldBars: { text: "포도당당 ATP: 발효와 유산소 호흡의 비교.", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
