// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "4장", title: "해당 과정", sub: "포도당이 쪼개지고, ATP가 만들어지고, NAD⁺가 소모된다",
    body: `
      <p class="lede">해당 과정은 지구상 거의 모든 세포의 세포질 기질에서 열 단계에 걸쳐 포도당 1분자를 피루브산 2분자로 쪼갭니다. 산소가 필요 없으며, ATP 2분자를 순수하게 벌어 줍니다.</p>
      <p>그림은 포도당의 탄소 6개(검은색)를 따라 경로를 내려갑니다. 처음 다섯 단계인 <b>준비 단계</b>에서 세포는 ATP 2분자를 <i>소비</i>해 당에 인산(빨간색)을 붙인 뒤, 이를 탄소 3개짜리 두 절반으로 자릅니다. 마지막 다섯 단계인 <b>수확 단계</b>에서는 각 절반이 산화되어 ATP 2분자씩, 모두 4분자와 NADH 1분자를 냅니다.</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>이 단원은 대사를 움직이는 자유 에너지 계산에서 시작해, 경로를 따라 걷고, 경로의 방향과 속도를 정하는 세 단계를 찾고, 산소가 없을 때 NADH가 어떻게 되는지를 따라간 뒤, 반대 방향으로 가는 경로인 <b>포도당 신생합성</b>으로 끝납니다.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "열 단계를 내려가는 포도당",
  },
  {
    kicker: '4.1', title: "자유 에너지와 ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">반응은 자유 에너지 변화가 음일 때만 앞으로 진행됩니다. 세포에서 그 변화는 표에 나온 표준값뿐 아니라 농도에도 달려 있습니다.</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′°는 생화학 표준 조건(모든 것이 1 M, pH 7)에서의 변화입니다. <i>Q</i>는 실제로 존재하는 생성물과 반응물의 비입니다. 평형에서는 Δ<i>G</i> = 0입니다.</p>
      <p><b>ATP</b>는 반응 사이에서 자유 에너지를 나릅니다. 말단(γ) 인산을 떼어 내면 많은 에너지가 방출됩니다. Δ<i>G</i>′° = ${A.dG0} kJ/mol(37 °C에서 <i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)})입니다. 생성물은 공명과 음전하의 밀집 완화로 안정화됩니다.</p>
      <p><b>풀이 예제.</b> 사람 적혈구에서 [ATP] = ${A.atp * 1e3} mM, [ADP] = ${A.adp * 1e3} mM, [P<sub>i</sub>] = ${A.pi * 1e3} mM입니다. 37 °C에서 <i>RT</i> = ${f2(M.RT)} kJ/mol일 때:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>세포는 ATP를 ADP와의 평형에서 멀리 떨어뜨려 유지하므로, 가수분해는 표의 값보다 훨씬 많은 에너지를 방출합니다. 이것이 세포가 쓰는 자유 에너지입니다.</p>
      <p><b>짝지음.</b> 불리한 반응은 유리한 반응과 중간체를 공유하면 두 Δ<i>G</i>가 더해져 앞으로 진행됩니다. 포도당 + P<sub>i</sub> → 포도당 6-인산(+13.8 kJ/mol)은 일어나지 않지만, 포도당 + ATP → 포도당 6-인산 + ADP는 일어나며(${M.STEPS[0][3]} kJ/mol), 이것이 해당 과정의 첫 단계입니다.</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "γ 인산을 잃고 되찾는 ATP",
  },
  {
    kicker: '4.2', title: "열 단계", sub: "ATP 2분자를 투자하고 4분자를 거둔다",
    body: `
      <p class="lede">각 단계는 저마다의 효소가 촉매합니다. 논리는 포도당을 가두고, 고르게 쪼갠 뒤, 인산기를 ADP로 옮기는 것입니다.</p>
      <table class="data">
        <tr><th>단계</th><th>효소</th><th>일어나는 일</th></tr>
        <tr><td>1</td><td>헥소키네이스</td><td>ATP가 포도당을 인산화하여 세포 안에 가둔다</td></tr>
        <tr><td>2</td><td>인산헥소스 이성질화효소</td><td>포도당 6-P가 과당 6-P로</td></tr>
        <tr><td>3</td><td>포스포프럭토키네이스-1</td><td>두 번째 ATP 소비: 과당 1,6-이중인산(결정 단계)</td></tr>
        <tr><td>4</td><td>알돌레이스</td><td>탄소 6개짜리 당이 삼탄당 두 개로 잘린다</td></tr>
        <tr><td>5</td><td>삼탄당 인산 이성질화효소</td><td>DHAP가 글리세르알데하이드 3-P로, 두 절반이 모두 이어진다</td></tr>
        <tr><td>6</td><td>글리세르알데하이드 3-P 탈수소효소</td><td>산화: NAD<sup>+</sup>가 NADH로, P<sub>i</sub>가 붙는다</td></tr>
        <tr><td>7</td><td>포스포글리세르산 인산화효소</td><td>1,3-BPG가 인산을 ADP에 주어 ATP가 된다</td></tr>
        <tr><td>8</td><td>포스포글리세르산 뮤테이스</td><td>인산이 C-3에서 C-2로 옮겨 간다</td></tr>
        <tr><td>9</td><td>에놀레이스</td><td>물이 제거된다: 포스포에놀피루브산(PEP)</td></tr>
        <tr><td>10</td><td>피루브산 인산화효소</td><td>PEP가 인산을 ADP에 주어 ATP가 된다</td></tr>
      </table>
      <p>6단계에서 10단계는 포도당 하나당 두 번 일어납니다. 7단계와 10단계는 <b>기질 수준 인산화</b>로, 인산이 고에너지 기질에서 ADP로 직접 전달됩니다. 계산하면 1단계와 3단계에서 −2 ATP, 7단계에서 +2, 10단계에서 +2이므로 순 <b>2 ATP</b>이고, 6단계에서 <b>NADH 2분자</b>를 얻습니다.</p>
      <p>피루브산은 아직 포도당 에너지의 대부분을 가지고 있습니다. 산소가 있으면 시트르산 회로(5단원)로 가고, 없으면 환원됩니다(4.5쪽).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "계산: −2, +4",
  },
  {
    kicker: '4.3', title: "어느 단계가 결정하는가", sub: "평형에서 멀리 떨어진 단계와 가까운 단계",
    body: `
      <p class="lede">세포에서 중요한 것은 Δ<i>G</i>′°가 아니라 Δ<i>G</i>입니다. 적혈구에서 측정하면 해당 과정의 단계 중 7개는 평형 가까이에 있고 3개는 평형에서 멉니다.</p>
      <table class="data">
        <tr><th>단계</th><th>Δ<i>G</i>′° (kJ/mol)</th><th>적혈구에서의 Δ<i>G</i></th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>평형 가까이</b>(Δ<i>G</i>가 0에 가까움): 이 단계들은 농도가 미는 쪽으로 진행됩니다. 알돌레이스가 눈에 띄는 경우입니다. Δ<i>G</i>′° = +${ald[3]} kJ/mol로 표 위에서는 크게 불리하지만, 세포에서는 ${sgn(ald[4])} kJ/mol인데, 이는 생성물이 아주 낮은 농도로 유지되기 때문입니다(기질 하나에서 생성물 둘이 나오면 <i>Q</i>가 작아집니다).</p>
      <p><b>평형에서 멂</b>: 1단계(헥소키네이스), 3단계(포스포프럭토키네이스-1), 10단계(피루브산 인산화효소)입니다. 이들은 사실상 비가역적이어서 경로에 방향을 주며, 경로가 <b>조절</b>되는 곳이기도 합니다. 평형 가까이에 있는 효소의 활성을 바꿔도 흐름은 거의 변하지 않지만, 이 세 효소는 흐름을 좌우합니다.</p>
      <p>경로 전체에서 표의 Δ<i>G</i>′° 값(6–10단계는 두 번 계산)의 합은 ${f1(M.sumDG0)} kJ/mol이고, Δ<i>G</i>의 합은 ${f1(M.sumDG)} kJ/mol입니다. 해당 과정은 처음부터 끝까지 내리막입니다.</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "적혈구에서 각 단계의 ΔG",
  },
  {
    kicker: '4.4', title: "해당 과정의 조절", sub: "포스포프럭토키네이스-1은 세포의 에너지를 읽는다",
    body: `
      <p class="lede">세포는 ATP가 필요할 때 해당 과정을 빠르게, 충분할 때는 느리게 돌립니다. 주된 조절 지점은 포스포프럭토키네이스-1(PFK-1)이며, 해당 과정에만 해당하는 첫 단계입니다.</p>
      <ul>
        <li><b>ATP</b>는 PFK-1의 기질이면서 알로스테릭 저해제이기도 합니다. 농도가 높으면 조절 부위에 결합해 과당 6-인산에 대한 효소의 <i>K</i><sub>0.5</sub>를 높입니다. 그림(가상의 수치)에서 <i>K</i><sub>0.5</sub>는 ${M.PFK.lowATP}와 ${M.PFK.highATP} mM 사이를 오갑니다.</li>
        <li>ATP가 쓰이면서 늘어나는 <b>AMP</b>와 <b>ADP</b>는 저해를 풀어 줍니다. 아데닐산 인산화효소가 2 ADP ⇌ ATP + AMP를 평형 가까이 유지하므로, ATP가 조금 줄면 AMP는 상대적으로 크게 늘어납니다. 민감한 신호입니다.</li>
        <li>시트르산 회로가 가득 찼다는 표시인 <b>시트르산</b>은 PFK-1을 저해합니다.</li>
        <li>혈당이 높을 때(인슐린이 신호) 만들어지는 <b>과당 2,6-이중인산</b>은 간에서 강력한 활성화제입니다.</li>
      </ul>
      <p>과당 6-인산이 ${M.PFK.highATP / 2} mM일 때 효소는 ATP가 낮으면 최대 속도의 ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}%로, ATP가 높으면 ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}%로 작동합니다.</p>
      <p>나머지 두 비가역 단계도 조절됩니다. 헥소키네이스는 자기 생성물인 포도당 6-인산으로 저해되고, 피루브산 인산화효소는 ATP와 알라닌으로 저해되며 과당 1,6-이중인산으로 활성화됩니다(바로 앞 단계에서 오는 <b>전향 활성화</b>).</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "ATP가 PFK-1을 느리게 한다",
  },
  {
    kicker: '4.5', title: "발효", sub: "산소 없이 NAD⁺ 재생하기",
    body: `
      <p class="lede">6단계는 NAD<sup>+</sup>가 필요한데 세포에는 조금밖에 없습니다. NADH를 다시 산화시킬 산소가 없으면, 세포가 전자를 내줄 다른 길을 찾지 못하는 한 해당 과정은 몇 초 안에 멈춥니다.</p>
      <p>답은 전자를 피루브산에 넘기는 것입니다. <b>젖산 발효</b>(전력 질주하는 근육, 적혈구, 많은 세균)에서는 젖산 탈수소효소가 피루브산을 젖산으로 환원합니다.</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>그림이 그 고리입니다. NAD<sup>+</sup>(흰색)는 GAPDH에서 전자를 받아 NADH(파란색)가 되고, NADH는 LDH에서 전자를 피루브산에 주어 다시 NAD<sup>+</sup>가 됩니다. 순 NADH는 만들어지지 않으며, 세포는 해당 과정에서 포도당당 <b>2 ATP</b>를 지킵니다.</p>
      <p><b>알코올 발효</b>(효모)에서는 피루브산이 먼저 탈카복실화되어 아세트알데하이드가 되고 CO<sub>2</sub>가 나오며, 아세트알데하이드는 NADH에 의해 에탄올로 환원됩니다. CO<sub>2</sub>는 빵을 부풀리고, 에탄올은 맥주와 포도주에 들어 있습니다.</p>
      <p>포도당당 ATP 2분자는 적은 수확입니다. 산소로 포도당을 완전히 산화시키면 약 30에서 32가 나오므로(6단원), 발효하는 세포는 같은 ATP를 얻으려고 포도당을 약 15배 빠르게 태웁니다. 근육이 만든 젖산은 간으로 가서 다시 포도당이 되며, 이것이 <b>코리 회로</b>입니다.</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "돌고 도는 NAD⁺와 NADH",
  },
  {
    kicker: '4.6', title: "포도당 신생합성", sub: "비가역 단계를 돌아가며 포도당 만들기",
    body: `
      <p class="lede">간과 신장은 피루브산, 젖산, 글리세롤, 대부분의 아미노산에서 포도당을 만듭니다. 해당 과정의 가역적인 7단계를 거꾸로 이용하고, 되돌릴 수 없는 3단계는 새 효소로 우회합니다.</p>
      <table class="data">
        <tr><th>우회로</th><th>효소</th><th>우회하는 단계</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>첫 번째 우회로는 두 단계와 두 구획을 거칩니다. 미토콘드리아의 피루브산 카복실화효소가 ATP를 써서 CO<sub>2</sub>를 붙여 옥살아세트산을 만들고, PEP 카복시키네이스가 GTP를 써서 이를 다시 떼어 내 PEP를 만듭니다. 에너지를 두 번 쓰는 것이 반대 방향을 유리하게 만듭니다.</p>
      <p><b>비용.</b> 피루브산 2분자에서 포도당 1분자를 만들려면 ATP ${M.GNG.atp}, GTP ${M.GNG.gtp}, NADH ${M.GNG.nadh}이 필요하며, 반대 방향의 해당 과정이 주는 2 ATP와 2 NADH와 비교됩니다. 추가된 네 개의 인산무수물 결합이 양방향 모두 내리막이 되게 하는 대가입니다.</p>
      <p><b>상호 조절.</b> 두 경로가 동시에 돌면 세포는 <b>헛돌이 회로</b>로 ATP만 태우게 됩니다. 그래서 한쪽을 빠르게 하는 신호는 다른 쪽을 느리게 합니다. 과당 2,6-이중인산과 AMP는 PFK-1을 활성화하고 과당 1,6-이중인산 가수분해효소를 저해하며, 아세틸-CoA는 피루브산의 산화를 저해하면서 피루브산 카복실화효소를 활성화합니다.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "세 우회로가 경로를 거슬러 올라간다",
  },
];

export const PLATES = {
  adenosine: { text: "아데노신: 염기 아데닌이 당 리보스에 붙은 것. 인산들은 리보스의 5′ 탄소에 매달려 있다.", facts: () => [] },
  phosphates: { text: "α와 β 인산. ADP에서는 β 인산이 사슬의 끝이다.", facts: () => [] },
  gamma: { text: "γ 인산: 다른 분자로 옮겨 가거나 무기 인산(Pi)으로 방출된다.", facts: () => [["가수분해의 ΔG°′", `${A.dG0} kJ/mol`], ["적혈구에서의 ΔG", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "같은 반응, 서로 다른 자유 에너지 변화 둘: 모든 것이 1 M일 때와 세포가 유지하는 농도에서.", facts: () => [["ATP, ADP, Pi", `${A.atp * 1e3}, ${A.adp * 1e3}, ${A.pi * 1e3} mM`]] },
  stations: { text: "포도당에서 피루브산까지의 열 가지 중간체. 포도당 다음부터는 모두 인산을 달고 있어 세포 안에 머문다.", facts: () => [] },
  carbons: { text: "포도당의 탄소 6개. 알돌레이스와 삼탄당 인산 이성질화효소를 거친 뒤 똑같은 탄소 3개짜리 분자 두 개가 함께 나아간다.", facts: s => { const t = M.tally(s.c); return [["완료한 단계", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "포도당당 에너지 출입: ATP 2분자 소비(빨간색), ATP 4분자와 NADH 2분자 생성(파란색).", facts: s => { const t = M.tally(s.c); return [["순 ATP", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "포도당 신생합성이 해당 과정의 비가역 단계를 피해 가는 세 우회로.", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "헥소키네이스, 포스포프럭토키네이스-1, 피루브산 인산화효소: 세포에서 큰 음의 ΔG. 이들이 방향을 정하며 조절된다.", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "나머지 단계: ΔG가 0에 가까우므로 같은 효소가 거꾸로 포도당 신생합성에도 쓰인다.", facts: () => [] },
  lowATP: { text: "ATP가 낮을 때의 PFK-1: 과당 6-인산에 대한 친화도가 높아 해당 과정이 돈다.", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "ATP가 높을 때의 PFK-1: 조절 부위의 ATP가 친화도를 낮춰 해당 과정이 느려진다.", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "세포의 에너지 충전율이 오르내릴 때의 PFK-1.", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "NAD⁺가 거치는 경로: 해당 과정에서 환원되고, 발효로 다시 산화된다.", facts: () => [] },
  gapdh: { text: "글리세르알데하이드 3-인산 탈수소효소, 6단계: 해당 과정의 유일한 산화.", facts: () => [['makes', "포도당당 NADH 2분자"]] },
  ldh: { text: "젖산 탈수소효소: 피루브산이 NADH의 전자를 받아 젖산이 된다.", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺(흰색)와 NADH(파란색): 전자를 GAPDH에서 LDH로 실어 나르는 하나의 운반체.", facts: () => [] },
};
