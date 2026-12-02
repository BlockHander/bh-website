// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "1장", title: "계와 물성", sub: "열역학이 추적하는 것",
    body: `
      <p class="lede">열역학은 에너지의 과학입니다. 에너지가 어떻게 저장되는지, 열과 일로 어떻게 이동하는지, 그리고 그 이동 중 어떤 것은 저절로 일어나고 어떤 것은 결코 일어나지 않는 이유를 다룹니다. 발전소, 제트 엔진, 냉장고, 모든 컴퓨터 칩의 냉각이 열역학으로 돌아갑니다.</p>
      <p>실린더 속에서 일정한 양의 기체가 아래에서 가열됩니다. 분자가 빨라지고, 기체가 팽창해 무게추가 얹힌 피스톤을 들어 올립니다. 열은 바닥을 통해 들어왔고, 일은 위쪽으로 나갔습니다. 식히면 두 화살표가 모두 뒤집힙니다.</p>
      <p>열역학의 모든 문제는 같은 방식으로 시작합니다. 장부를 적어 둘 세계의 한 부분인 <b>계</b>를 고르고 그 경계를 긋습니다. 그다음 그 경계를 무엇이 넘나드는지(열, 일, 질량), 그리고 계가 처음과 나중에 어떤 상태인지 묻습니다. 이 단원은 그 장부를 세웁니다. 계, 물성과 상태, 압력, 온도, 그리고 과정입니다.</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "열이 들어가고, 일이 나온다",
  },
  {
    kicker: '1.1', title: "계와 검사 체적", sub: "닫힌계, 열린계, 고립계",
    body: `
      <p class="lede"><b>계</b>는 우리가 연구하려고 고른 물질의 양이나 공간의 영역입니다. 그 바깥의 모든 것은 <b>주위</b>이고, 둘 사이의 면은 <b>경계</b>입니다. 경계는 실재할 수도 가상일 수도 있고, 고정되어 있을 수도 움직일 수도 있습니다.</p>
      <ul><li><b>닫힌계</b>(검사 질량): 질량이 일정한 계. 질량은 경계를 넘지 않지만, 에너지는 열이나 일로 넘을 수 있습니다. 피스톤 아래의 기체가 그 예이며, 피스톤이 올라가면 경계도 움직입니다.</li>
      <li><b>열린계</b>(<b>검사 체적</b>): 보통 장치 둘레에 잡은, 질량이 흘러 지나가는 공간 영역. 그 경계가 <b>검사 표면</b>입니다. 노즐, 터빈, 압축기, 펌프, 열교환기는 모두 이렇게 해석합니다.</li>
      <li><b>고립계</b>: 질량도 에너지도 경계를 넘지 않는 계. 밀봉되고 완벽하게 단열된 플라스크가 이에 가깝습니다. 우주 전체가 하나의 고립계입니다.</li></ul>
      <p>계를 고르는 것은 장치에 대한 사실이 아니라 선택입니다. 같은 자동차 엔진도 검사 체적(공기와 연료가 들어가고 배기가 나옴)으로 볼 수 있고, 한 행정 동안은 한 실린더에 갇힌 기체의 닫힌 질량으로 볼 수도 있습니다. 경계를 넘는 것을 세기 가장 쉬운 쪽을 고르세요.</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "닫힌계, 열린계, 고립계",
  },
  {
    kicker: '1.2', title: "물성, 상태, 평형", sub: "세기 성질과 크기 성질",
    body: `
      <p class="lede"><b>물성</b>은 계의 측정 가능한 모든 특성입니다. 압력 <i>P</i>, 온도 <i>T</i>, 부피 <i>V</i>, 질량 <i>m</i>, 에너지 <i>E</i>가 그 예입니다. 계를 반으로 자르고 어떤 물성이 변하는지 물어봅시다.</p>
      <ul><li><b>세기</b> 성질은 크기에 의존하지 않습니다. <i>T</i>, <i>P</i>, 밀도 ρ가 그렇습니다. 각 반쪽은 전체와 같은 값을 가집니다.</li><li><b>크기</b> 성질은 크기에 비례합니다. <i>m</i>, <i>V</i>, <i>E</i>가 그렇습니다. 각 반쪽은 절반을 가집니다.</li></ul>
      <p>크기 성질을 질량으로 나눈 것은 <b>비</b>성질이며 세기 성질입니다. 비부피 <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ, 비에너지 <i>e</i> = <i>E</i>/<i>m</i>이 그 예입니다. 소문자는 단위 질량당 값입니다.</p>
      <p><b>예제.</b> 단단한 상자에 ${M.BLK.P} kPa, ${M.BLK.T} K의 공기가 ${f(M.BLK.V, 3)} m³ 들어 있습니다. 여기서 공기는 이상 기체로 행동하며(2장) <i>R</i> = ${M.AIR.R} kJ/(kg·K)입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>칸막이를 밀어 넣고 두 반쪽을 떼어 놓으면, 각각 ${f(M.BLK.V / 2, 3)} m³에 ${f(M.BLK_M / 2, 3)} kg이 들어 있고 여전히 ${M.BLK.P} kPa, ${M.BLK.T} K, ${f(M.BLK_RHO, 3)} kg/m³입니다.</p>
      <p>계의 <b>상태</b>는 물성값들의 집합입니다. 계 안에서 저절로 변하는 것이 없을 때 계는 <b>평형</b>에 있습니다. 힘의 불균형이 없고(역학적 평형), 온도 차가 없고(열적 평형), 알짜 반응이나 상변화가 없습니다. 물성은 평형 상태에서만 정의됩니다. <b>상태 공준</b>은 상태를 정하는 데 몇 개가 필요한지 말해 줍니다. <b>단순 압축성 계</b>(압축 일만 중요한 계로, 대부분의 유체가 해당합니다)에서는 독립인 세기 성질 두 개가 상태를 정합니다. 다른 모든 물성은 거기서 따라 나옵니다.</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "계의 절반",
  },
  {
    kicker: '1.3', title: "압력", sub: "절대 압력, 게이지 압력, 진공",
    body: `
      <p class="lede"><b>압력</b>은 유체가 단위 넓이에 수직으로 가하는 힘입니다. <i>P</i> = <i>F</i>/<i>A</i>. SI 단위는 파스칼이며 1 Pa = 1 N/m²입니다. 공학에서는 주로 킬로파스칼과 메가파스칼을 씁니다. 표준 대기압은 101.325 kPa = 1 atm입니다.</p>
      <p>대부분의 압력계는 압력과 주변 대기의 차이를 읽습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>열역학 관계식에는 항상 <b>절대</b> 압력을 씁니다. '220 kPa'인 타이어는 절대 압력으로 약 320 kPa입니다. 절대 압력 ${M.VAC.abs} kPa의 증기 응축기는 바깥 공기가 ${M.PATM} kPa일 때 ${f(M.PATM - M.VAC.abs, 1)} kPa의 진공 상태에 있습니다.</p>
      <p>정지한 유체에서는 각 층이 위의 유체의 무게를 떠받치므로 깊이에 따라 압력이 커집니다.</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>이것이 <b>마노미터</b>의 원리입니다. U자관의 한쪽 다리는 탱크에 연결하고 다른 쪽은 공기에 열어 둡니다. 탱크의 여분의 압력이 열린 쪽의 더 높은 액주와 균형을 이루는 곳에서 액체가 멈춥니다.</p>
      <p><b>예제.</b> 수은(ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³)이 열린 쪽 다리에서 <i>h</i> = ${f(M.MANO.h, 2)} m 더 높이 서 있고, 대기압은 ${M.PATM} kPa입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "탱크에 연결한 마노미터",
  },
  {
    kicker: '1.4', title: "온도와 열역학 제0법칙", sub: "온도계들이 합의하는 것",
    body: `
      <p class="lede">뜨거운 블록을 차가운 블록에 맞대면 온도가 같아질 때까지 열이 흐릅니다. 이때 둘은 <b>열평형</b>에 이릅니다. <b>열역학 제0법칙</b>은 두 물체가 각각 제삼의 물체와 열평형에 있으면 서로도 열평형에 있다고 말합니다.</p>
      <p>당연하게 들리지만 온도계가 가능한 것은 이 법칙 덕분입니다. 온도계가 제삼의 물체입니다. 온도계가 A에서와 B에서 같은 값을 읽으면, A와 B가 맞닿아도 열을 주고받지 않을 것입니다.</p>
      <p>온도 눈금은 1 atm에서 물이 얼고 끓는 것처럼 재현할 수 있는 상태를 바탕으로 만듭니다. 네 가지 눈금 중 둘은 가능한 가장 낮은 온도인 <b>절대 영도</b>에서 시작하며, 열역학 방정식에는 그 눈금을 씁니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>켈빈과 섭씨 한 눈금은 크기가 같으므로 온도 <i>차</i>는 둘에서 같습니다. Δ<i>T</i>(K) = Δ<i>T</i>(°C). 마찬가지로 Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K)입니다.</p>
      <p><b>예제.</b> 실온 ${M.SCALE.ex} °C는 ${f(M.toK(M.SCALE.ex), 2)} K, ${f(M.toF(M.SCALE.ex), 0)} °F, ${f(M.toR(M.SCALE.ex), 2)} R입니다. '25 °C'를 50 °C로 두 배로 해도 물리적으로 두 배가 되는 것은 없습니다. 절대 눈금에서는 ${f(M.toK(25), 2)} K에서 ${f(M.toK(50), 2)} K로, ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}% 오릅니다.</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "하나의 온도, 네 가지 눈금",
  },
  {
    kicker: '1.5', title: "과정과 사이클", sub: "상태 사이의 경로",
    body: `
      <p class="lede">한 평형 상태에서 다른 평형 상태로의 모든 변화가 <b>과정</b>이고, 그것이 거치는 상태들의 연속이 <b>경로</b>입니다. <b>사이클</b>은 계를 처음 상태로 되돌리는 과정들의 연속입니다.</p>
      <p>경로는 그 위의 모든 상태가 평형 상태일 때만 그릴 수 있습니다. 그럴 만큼 느린 과정이 <b>준평형</b>(또는 준정적) 과정입니다. 실제 과정은 더 빠르지만 많은 경우 이에 가깝습니다. 자동차 엔진에서 피스톤은 기체 속 음속에 비해 느리게 움직이므로 압력이 거의 균일하게 유지됩니다.</p>
      <p>한 물성을 고정하는 과정에는 접두사 <i>iso</i>가 붙은 이름이 있습니다.</p>
      <ul><li><b>등온</b>: <i>T</i> 일정</li><li><b>등압</b>: <i>P</i> 일정</li><li><b>등적</b>(정적): <i>v</i> 일정</li><li><b>등엔트로피</b>: 엔트로피 일정(6장)</li></ul>
      <p>그림은 <i>P</i>–<i>v</i> 선도 위에서 네 과정의 사이클을 돌립니다. 공기가 1에서 2로 압축되고, 2에서 3으로 일정한 부피에서 가열되고, 3에서 4로 팽창하고, 일정한 부피에서 냉각되어 1로 돌아갑니다. 가솔린 기관의 이상화된 사이클입니다(7장). 상태 1에서는 ${M.CYC.P1} kPa, ${f(M.CYC.v1, 2)} m³/kg이므로 <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K이고, 상태 3에서는 ${M.CYC.P3} kPa, ${f(M.CYC.v2, 2)} m³/kg이므로 <i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K입니다.</p>
      <p>한 바퀴 돌 때마다 모든 물성은 시작 값으로 돌아옵니다. 열과 일은 그렇지 않습니다. 그것들은 거치는 경로에 따라 달라지므로 물성이 아닙니다. 고리가 둘러싼 넓이는 사이클이 내는 알짜 일입니다(3장).</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "P–v 선도 위의 사이클",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "질량이 일정한 기체. 경계를 통해 열이 들어오거나 나갈 수 있고, 피스톤이 움직이면 일이 넘나들 수 있지만, 기체는 들어오지도 나가지도 않습니다.", facts: s => [["기체의 부피", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "가열되며 팽창" : "냉각되며 수축"]] },
  piston: { text: "피스톤과 무게추는 주위의 일부입니다. 피스톤이 움직이는 동안 무게추가 기체에 가하는 압력을 일정하게 유지합니다.", facts: () => [["속한 곳:", "주위"]] },
  boundary: { text: "계와 주위 사이의 면. 여기서는 실재하는 면(실린더 벽과 피스톤 면)이며 피스톤과 함께 움직입니다.", facts: () => [["넘나드는 질량", "없음: 닫힌계"]] },
  heatIn: { text: "열: 온도 차 때문에 경계를 넘는 에너지. 버너가 기체보다 뜨거울 때는 들어오고, 더 차가울 때는 나갑니다.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "기체로 들어감" : "기체에서 나감"]] },
  workOut: { text: "일: 힘이 어떤 거리만큼 작용하며 넘는 에너지. 팽창하는 기체가 피스톤을 밀어 올리므로 일이 계를 떠납니다.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "기체가 한 일" : "기체에 한 일"]] },
  open: { text: "노즐: 유체가 들어와 통로가 좁아지면서 빨라지고 나갑니다. 질량이 에너지를 싣고 검사 표면을 계속 넘나듭니다.", facts: () => [["해석 방식", "검사 체적"], ["질량이 넘나든다", 'yes']] },
  surface: { text: "검사 표면은 편리한 곳에 그리며, 보통 장치 바로 둘레입니다. 유체가 들어오고 나가는 곳에서는 유체를 가로지를 수도 있습니다.", facts: () => [['boundary', "공간에 고정됨"]] },
  isolated: { text: "밀봉되고 단열되었으며 벽이 단단합니다. 질량도 열도 일도 넘을 수 없습니다. 전체 에너지는 변할 수 없습니다.", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "계의 절반. 크기 성질은 전체의 절반이고, 세기 성질은 변하지 않습니다.", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "나머지 절반: 첫 번째와 같습니다. 비부피 v = V/m은 양쪽에서도 전체에서도 같습니다.", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "칸막이는 계를 나눌 뿐이며, 양쪽 공기의 상태는 변하지 않습니다. 세기 성질인지 가리는 시험입니다.", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "절대 압력이 오르내리는 단단한 기체 탱크. 압력은 마노미터로 가는 관의 입구를 포함해 안쪽 어디서나 같습니다.", facts: s => [["P (절대)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "수은이 든 U자관. 탱크가 한쪽을, 대기가 다른 쪽을 밀며, 높이 차 h가 압력 차 ρgh를 재줍니다.", facts: s => { const P = M.manoP(s.c); return [['h', `수은주 ${f(M.manoH(P) * 100, 1)} cm`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "절대 압력은 완전 진공에서부터, 게이지 압력은 대기압에서부터 잰 값입니다. 열역학 방정식에는 절대값이 필요합니다.", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "켈빈 눈금: 절대 눈금이며, 0 K가 절대 영도이고 한 눈금의 크기는 섭씨와 같습니다.", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "섭씨 눈금: 어는점이 0 °C, 끓는점이 100 °C(1 atm에서).", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "화씨 눈금: 같은 두 점이 32 °F와 212 °F이고, 사이는 180눈금입니다.", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "랭킨 눈금: 절대 눈금이며, 한 눈금의 크기는 화씨와 같습니다. 영국식 단위와 함께 씁니다.", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "1 atm에서 물의 어는점과 끓는점을 각 눈금으로 읽은 값. 같은 높이의 온도계는 모두 같은 온도를 각자의 단위로 읽습니다.", facts: () => [["어는점", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["끓는점", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "공기를 상태 1로 되돌리는 네 개의 준평형 과정. 한 바퀴가 끝날 때마다 모든 물성이 처음 값으로 돌아옵니다.", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "경로를 따라 움직이는 공기의 상태. 독립인 두 물성(여기서는 P와 v)이 상태를 정하고, 온도는 Pv = RT에서 따라 나옵니다.", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "사이클이 둘러싼 넓이. 시계 방향으로 돌면 기체가 팽창하며 하는 일이 압축될 때 받는 일보다 많으며, 그 차이가 사이클의 알짜 일입니다.", facts: () => [['sense', "시계 방향: 알짜 일이 나감"]] },
};
