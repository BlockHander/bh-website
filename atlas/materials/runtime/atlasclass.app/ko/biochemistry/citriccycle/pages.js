// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "5장", title: "시트르산 회로", sub: "탄소 2개가 들어가고, CO₂ 2개가 나온다",
    body: `
      <p class="lede">해당 과정은 포도당의 에너지 대부분을 피루브산에 남겨 둡니다. 미토콘드리아 기질에서 일어나는 시트르산 회로가 이 일을 마무리합니다. 탄소 2개짜리 아세틸기를 산화시켜 CO<sub>2</sub> 2개로 만들고, 전자를 운반체에 실어 줍니다.</p>
      <p>그림이 그 회로입니다. 아세틸기(빨간 탄소)가 탄소 4개짜리 <b>옥살아세트산</b>과 결합해 탄소 6개짜리 시트르산이 됩니다. 여덟 단계 뒤 탄소 2개가 CO<sub>2</sub>로 떠났고 옥살아세트산이 돌아와 다음 아세틸기를 맞을 준비를 합니다. 그동안 회로는 NADH ${Y.nadh}개, FADH<sub>2</sub> ${Y.fadh2}개, GTP ${Y.gtp}개를 만듭니다.</p>
      <p>1937년에 이를 밝혀낸 한스 크렙스의 이름을 따서 <b>크렙스 회로</b>, 시트르산에 카복실기가 세 개 있다는 데서 <b>트라이카복실산(TCA) 회로</b>라고도 부릅니다.</p>
      <p>이 단원은 피루브산에서 아세틸-CoA로, 여덟 단계를 한 바퀴 돌아, 회로의 에너지 수지와 조절을 거쳐, 회로에 연료를 공급하는 또 하나의 연료인 지방으로 끝납니다. 지방은 탄소 2개씩 들어옵니다.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "회로, 한 바퀴",
  },
  {
    kicker: '5.1', title: "피루브산에서 아세틸-CoA로", sub: "피루브산 탈수소효소 복합체",
    body: `
      <p class="lede">피루브산은 미토콘드리아로 들어와 산화됩니다. 카복실기는 CO<sub>2</sub>로 떠나고, 남은 탄소 2개는 조효소 A에 붙습니다.</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p><b>피루브산 탈수소효소 복합체</b>는 효소 세 가지가 각각 여러 개씩 하나의 입자로 모인 것입니다. E1이 CO<sub>2</sub>를 떼고, E2가 아세틸기를 CoA로 옮기고, E3가 전자를 NAD<sup>+</sup>에 넘깁니다. 중간체는 복합체를 떠나지 않으며, E2의 길고 유연한 리포일 팔이 한 활성 부위에서 다음 활성 부위로 그것을 실어 나릅니다.</p>
      <table class="data">
        <tr><th>조인자</th><th>유래한 비타민</th><th>쓰이는 곳</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>티아민(비타민 B<sub>1</sub>)이 모자라면 이 단계가 마비됩니다. 그로 인한 병인 <b>각기병</b>은 신경과 심장에 먼저 나타나는데, 뇌는 거의 전적으로 포도당으로 움직이기 때문입니다.</p>
      <p>이 단계는 비가역적입니다. 동물은 아세틸-CoA를 피루브산으로 되돌릴 수 없으므로, 탄소가 모두 아세틸-CoA로 들어오는 지방산으로는 포도당을 만들 수 없습니다.</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "피루브산이 탄소를 잃는다",
  },
  {
    kicker: '5.2', title: "여덟 단계", sub: "축합, 재배열, 산화, 재생",
    body: `
      <p class="lede">회로의 계획은 간단합니다. 탄소 6개짜리 산을 만들고, 두 번의 산화로 탄소 2개를 CO<sub>2</sub>로 떼어 낸 뒤, 남은 탄소 4개짜리에서 두 번 더 반응해 옥살아세트산을 다시 만듭니다.</p>
      <table class="data">
        <tr><th>단계</th><th>효소</th><th>생성물</th><th>내놓는 것</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>1단계</b>는 아세틸-CoA를 옥살아세트산과 축합합니다. 싸이오에스터의 가수분해가 이 반응을 크게 유리하게 만듭니다.</li>
        <li><b>2단계</b>는 하이드록시기를 산화될 수 있는 탄소로 옮깁니다.</li>
        <li><b>3단계와 4단계</b>는 <b>산화적 탈카복실화</b>입니다. 각각 CO<sub>2</sub>와 NADH를 내놓습니다. α-케토글루타르산 탈수소효소는 피루브산 탈수소효소 복합체와 똑같이, 같은 조인자로 작동합니다.</li>
        <li><b>5단계</b>는 석신일-CoA 싸이오에스터의 에너지를 이용해 GTP(또는 ATP)를 만드는 기질 수준 인산화입니다.</li>
        <li><b>6단계에서 8단계</b>는 석신산을 옥살아세트산으로 되돌립니다. FADH<sub>2</sub>를 만드는 산화, 수화, 그리고 NADH를 만드는 산화입니다. 석신산 탈수소효소는 회로의 효소 중 유일하게 내막에 붙어 있으며, 호흡 사슬의 복합체 II이기도 합니다.</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "여덟 단계를 한 바퀴",
  },
  {
    kicker: '5.3', title: "한 바퀴가 만드는 것", sub: "그리고 탄소가 가는 곳",
    body: `
      <p class="lede">회로 자체는 ATP를 거의 만들지 않습니다. 회로의 산물은 전자이며, NADH와 FADH<sub>2</sub>가 이를 호흡 사슬로 날라 가고, 그곳에서 전자가 세포가 만드는 ATP 대부분의 값어치를 합니다.</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>풀이 예제.</b> 산화적 인산화에서 NADH 하나는 약 ${P.nadh} ATP, FADH<sub>2</sub> 하나는 약 ${P.fadh2} ATP의 값어치가 있습니다(6단원). 한 바퀴는 ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP의 값어치입니다. 포도당 하나는 아세틸-CoA 2개를 만들므로, 회로는 포도당당 ${2 * M.atpPerAcetyl} ATP의 값어치이며, 해당 과정의 2와 비교됩니다.</p>
      <p><b>탄소 추적하기.</b> 3단계와 4단계에서 CO<sub>2</sub>로 떠나는 탄소 2개는 방금 들어온 2개가 아닙니다. 그림에서 아세틸 탄소(빨간색)는 한 바퀴를 살아남고, CO<sub>2</sub>는 옥살아세트산의 탄소(먹색)에서 나옵니다. 아세틸 탄소는 이후의 바퀴에서야 사라집니다. 여러 바퀴에 걸쳐 아세틸-CoA의 모든 탄소가 산화되지만, 한 바퀴에서 아세틸-CoA로 옥살아세트산이 만들어지지는 않습니다.</p>
      <p>회로는 옥살아세트산을 되돌려 주므로, 소량으로도 얼마든지 많은 아세틸-CoA를 처리할 수 있습니다. 회로는 <b>촉매적</b>입니다. 생합성을 위해 빠져나간 중간체(글루탐산염이 되는 α-케토글루타르산, 아스파르트산이 되는 옥살아세트산, 헴이 되는 석신일-CoA)는 채워 넣어야 하며, 이는 5.5쪽에서 다룹니다.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "아세틸 탄소는 한 바퀴를 살아남는다",
  },
  {
    kicker: '5.4', title: "회로의 에너지 수지", sub: "올라가는 한 단계, 다음 단계가 끌어 준다",
    body: `
      <p class="lede">대부분의 단계는 내리막으로 진행되지만, 마지막인 말산에서 옥살아세트산으로의 단계는 표준 조건에서 크게 오르막입니다. 그래도 회로는 계속 돕니다.</p>
      <table class="data">
        <tr><th>단계</th><th>효소</th><th>Δ<i>G</i>′° (kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>8단계인 말산 탈수소효소는 Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol입니다. 세포에서는 1단계인 시트르산 합성효소가 옥살아세트산이 생기는 만큼 빠르게 이를 없애기 때문에 이 반응이 앞으로 진행됩니다. 시트르산 합성효소의 Δ<i>G</i>′°는 ${sgn(M.CYCLE[0][3])} kJ/mol입니다. 미토콘드리아의 옥살아세트산 농도는 마이크로몰 이하로 유지되므로 8단계의 <i>RT</i> ln <i>Q</i>는 큰 음의 값이 됩니다.</p>
      <p>이것이 일반 원칙입니다. 경로의 각 단계가 모두 유리할 필요는 없고, 세포 안에서 각 단계의 실제 Δ<i>G</i>만 유리하면 되며, 이는 생성물을 끌어가는 방식으로 마련할 수 있습니다.</p>
      <p>한 바퀴에서 Δ<i>G</i>′° 값을 더하면 ${f1(M.sumDG0)} kJ/mol입니다(아코니테이스의 두 부분 단계는 2단계로 묶어 셈). 큰 에너지 방출은 사실상 비가역적인 세 단계에서 일어나며, 회로는 바로 거기서 조절됩니다.</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "각 단계의 ΔG°′",
  },
  {
    kicker: '5.5', title: "조절과 다시 채우기", sub: "조절되는 단계와 보충 반응",
    body: `
      <p class="lede">회로는 호흡 사슬이 NADH를 받아들이는 만큼만 빠르게 돕니다. 비가역적인 단계에서 속도가 조절되고, 중간체가 빠져나가면 다시 채워집니다.</p>
      <ul>
        <li><b>피루브산 탈수소효소</b>(회로로 들어가는 관문)는 생성물인 아세틸-CoA와 NADH, 그리고 ATP에 의해 저해됩니다. 또한 PDH 인산화효소에 의한 인산화로 꺼지는데, 이 효소는 같은 신호들로 활성화됩니다. 일하는 근육에서 Ca<sup>2+</sup>로 활성화되는 PDH 인산가수분해효소가 이를 다시 켭니다.</li>
        <li><b>시트르산 합성효소</b>는 NADH, 석신일-CoA, 그리고 시트르산 자신에 의해 저해됩니다.</li>
        <li><b>아이소시트르산 탈수소효소</b>는 ADP와 Ca<sup>2+</sup>로 활성화되고 ATP로 저해됩니다.</li>
        <li><b>α-케토글루타르산 탈수소효소</b>는 생성물인 석신일-CoA와 NADH로 저해되고 Ca<sup>2+</sup>로 활성화됩니다.</li>
      </ul>
      <p>논리는 이렇습니다. NADH/NAD<sup>+</sup> 비나 ATP/ADP 비가 높으면 세포에 에너지가 충분하다는 뜻이므로 회로가 느려집니다. 근육 수축의 신호인 Ca<sup>2+</sup>는 ATP가 줄어들기 전에 회로를 빠르게 합니다.</p>
      <p><b>보충 반응</b>(“채워 넣기”). 가장 중요한 보충 반응은 <b>피루브산 카복실화효소</b>입니다. 피루브산 + CO<sub>2</sub> + ATP → 옥살아세트산. 아세틸-CoA가 이 효소를 활성화하므로, 결합할 옥살아세트산이 모자라 아세틸기가 쌓이면 세포는 옥살아세트산을 더 만듭니다.</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "조절되는 단계",
  },
  {
    kicker: '5.6', title: "지방이 회로에 연료를 공급한다", sub: "β-산화, 탄소 2개씩",
    body: `
      <p class="lede">지방산은 몸에서 가장 풍부한 연료입니다. 미토콘드리아에서 탄소 2개씩 잘려 아세틸-CoA가 되며, 한 바퀴마다 FADH<sub>2</sub> 한 분자와 NADH 한 분자도 만들어집니다.</p>
      <p>지방산은 먼저 세포질 기질에서 CoA 싸이오에스터로 <b>활성화</b>되는데, 이때 인산무수물 결합 두 개(ATP → AMP + PP<sub>i</sub>)가 소모되며, 카르니틴 셔틀을 통해 기질로 운반됩니다. 그 뒤 <b>β-산화</b> 한 바퀴는 네 단계입니다. 산화(FADH<sub>2</sub>), 수화, 두 번째 산화(NADH), 그리고 CoA에 의한 싸이올 분해로, 아세틸-CoA를 잘라 내고 탄소가 2개 짧아진 사슬을 남깁니다.</p>
      <p><b>풀이 예제: 팔미트산</b>(탄소 ${M.PALM.n}개). ${M.rounds}바퀴로 아세틸-CoA ${M.rounds + 1}개로 잘립니다(마지막 바퀴는 2개를 남깁니다).</p>
      <table class="data">
        <tr><th></th><th>개수</th><th>개당 ATP</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>아세틸-CoA, 회로를 거침</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>활성화</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>합계</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>팔미트산(몰 질량 256 g/mol)은 ${M.palmATP} ATP를, 포도당(180 g/mol)은 약 32 ATP를 줍니다. 그램당으로는 지방이 당보다 약 ${f1((M.palmATP / 256) / (32 / 180))}배 많은 ATP를 내며, 물 없이 저장됩니다.</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "여덟 조각으로 잘리는 팔미트산",
  },
];

export const PLATES = {
  pyruvate: { text: "해당 과정에서 나온 피루브산. 카복실 탄소는 CO₂로 떠나고, 나머지 두 개가 아세틸기(빨간색)가 된다.", facts: () => [['carbons', '3']] },
  coa: { text: "조효소 A: 싸이올로 끝나는 긴 운반체. 아세틸기는 고에너지 싸이오에스터로 여기에 실린다.", facts: () => [["유래한 비타민", "판토텐산 (B₅)"]] },
  complex: { text: "피루브산 탈수소효소 복합체: E1, E2, E3와 조인자 다섯 가지가 중간체를 자리에서 자리로 넘긴다.", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "NAD⁺는 피루브산에서 떼어 낸 전자 두 개를 받아 NADH가 된다.", facts: () => [] },
  co2: { text: "포도당 분해에서 처음으로 완전히 산화되는 탄소.", facts: () => [] },
  stations: { text: "여덟 가지 중간체. 1단계에서 쓰인 옥살아세트산은 8단계에서 다시 만들어진다.", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "회로를 도는 탄소 골격. 빨간색: 이번 바퀴의 아세틸-CoA에서 온 탄소 두 개. 먹색: 옥살아세트산의 탄소 네 개, 그중 두 개가 CO₂로 떠난다.", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["다음 단계", M.CYCLE[k][2]]]; } },
  outputs: { text: "한 바퀴당: CO₂ 2개(3, 4단계), NADH 3개(3, 4, 8단계), FADH₂ 1개(6단계), GTP 1개(5단계).", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "회로 안에서 평형에서 먼 세 단계로, 각각 세포의 에너지 상태로 조절된다.", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "시트르산 합성효소(1단계)와 말산 탈수소효소(8단계). 앞의 큰 하강이 오르막인 뒤의 단계를 끌어 준다.", facts: () => [["1단계", `${M.CYCLE[0][3]} kJ/mol`], ["8단계", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "나머지 단계와 그 표준 자유 에너지 변화.", facts: () => [["여덟 개의 합", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "팔미토일-CoA: 한 바퀴마다 CoA 쪽 끝에서 탄소가 2개씩 짧아진다.", facts: s => [["완료한 회전", `${M.palmDone(s.c)} of ${M.rounds}`], ["남은 탄소", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "잘려 나온 아세틸-CoA, 각각 시트르산 회로를 돌게 된다.", facts: () => [["팔미트산에서", `${M.rounds + 1}`]] },
  carriers: { text: "한 바퀴마다 FADH₂ 하나와 NADH 하나가 호흡 사슬로 간다.", facts: () => [["팔미트산 1분자당", `${M.rounds} each`], ["총 ATP", `${M.palmATP}`]] },
};
